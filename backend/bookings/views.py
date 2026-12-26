from datetime import date, datetime, time, timedelta

from django.db import IntegrityError, transaction
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle
from rest_framework.views import APIView

from core.human import verify_human

from . import google_calendar
from .availability import DURATION, TZ, free_slots
from .models import Booking
from .serializers import BookingRequestSerializer

TAKEN = {"detail": "That time is no longer available. Please pick another."}


def _busy(start, end):
    """Site bookings plus the studio's Google Calendar, between two instants."""
    booked = Booking.objects.filter(start__lt=end, end__gt=start).values_list("start", "end")
    return list(booked) + google_calendar.busy_times(start, end)


def _day_bounds(first: date, last: date):
    return datetime.combine(first, time.min, TZ), datetime.combine(last + timedelta(days=1), time.min, TZ)


class SlotsView(APIView):
    """GET /api/bookings/slots/?start=YYYY-MM-DD&end=YYYY-MM-DD → free slot starts (ISO, studio dates)."""

    def get(self, request):
        try:
            first = date.fromisoformat(request.query_params["start"])
            last = date.fromisoformat(request.query_params["end"])
        except (KeyError, ValueError):
            return Response({"detail": "start and end must be YYYY-MM-DD."}, status=400)
        if last < first or (last - first).days > 62:
            return Response({"detail": "Date range must be 0–62 days."}, status=400)
        slots = free_slots(first, last, _busy(*_day_bounds(first, last)))
        return Response({"duration_minutes": int(DURATION.total_seconds() // 60), "slots": [s.isoformat() for s in slots]})


class BookingThrottle(AnonRateThrottle):
    rate = "10/hour"


class BookingCreateView(APIView):
    """POST /api/bookings/ → 201 with the booking, 409 if the slot was taken meanwhile."""

    throttle_classes = [BookingThrottle]

    def post(self, request):
        verify_human(request)
        serializer = BookingRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data
        start = data["start"]

        # Re-check against the live schedule: the slot list the visitor saw may be stale.
        studio_day = start.astimezone(TZ).date()
        if start not in free_slots(studio_day, studio_day, _busy(*_day_bounds(studio_day, studio_day))):
            return Response(TAKEN, status=409)
        try:
            with transaction.atomic():
                booking = Booking.objects.create(**data, end=start + DURATION)
        except IntegrityError:  # someone booked the same start a moment earlier
            return Response(TAKEN, status=409)

        booking.google_event_id = google_calendar.create_event(booking)
        if booking.google_event_id:
            booking.save(update_fields=["google_event_id"])
        return Response(
            {
                "id": booking.pk,
                "start": booking.start.isoformat(),
                "end": booking.end.isoformat(),
                "invite_sent": bool(booking.google_event_id),
            },
            status=201,
        )
