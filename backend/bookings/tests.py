from datetime import datetime, timezone as dt_timezone
from unittest.mock import patch

from django.core.cache import cache
from django.test import TestCase
from rest_framework.test import APIClient

NOW = datetime(2030, 1, 1, tzinfo=dt_timezone.utc)  # a Tuesday
MONDAY = "2030-01-07"
NINE_AM_LAGOS = "2030-01-07T08:00:00Z"  # Lagos is UTC+1


@patch("core.human.requests.post", **{"return_value.json.return_value": {"success": True}})
@patch("bookings.google_calendar._session", return_value=None)  # never touch the real calendar
@patch("django.utils.timezone.now", return_value=NOW)
class BookingFlowTests(TestCase):
    def setUp(self):
        cache.clear()  # reset the booking throttle
        self.client = APIClient()

    def slots(self, day=MONDAY):
        return self.client.get("/api/bookings/slots/", {"start": day, "end": day}).json()["slots"]

    def book(self, **extra):
        payload = {"turnstile_token": "t", "name": "Ada", "email": "ada@example.com", "start": NINE_AM_LAGOS, "timezone": "Europe/London"}
        return self.client.post("/api/bookings/", {**payload, **extra}, format="json")

    def test_working_day_has_sixteen_half_hour_slots(self, _now, _google, _human):
        slots = self.slots()
        self.assertEqual(len(slots), 16)  # 09:00–16:30 Lagos
        self.assertEqual(slots[0], "2030-01-07T09:00:00+01:00")

    def test_weekend_has_no_slots(self, _now, _google, _human):
        self.assertEqual(self.slots("2030-01-05"), [])

    def test_booking_removes_slot_and_blocks_double_booking(self, _now, _google, _human):
        res = self.book(guests=["bo@example.com", "ADA@example.com", "bo@example.com"])
        self.assertEqual(res.status_code, 201, res.content)
        self.assertFalse(res.json()["invite_sent"])  # Google not configured in tests
        self.assertEqual(len(self.slots()), 15)
        self.assertEqual(self.book(email="other@example.com").status_code, 409)

        from bookings.models import Booking
        self.assertEqual(Booking.objects.get().guests, ["bo@example.com"])

    def test_rejects_time_outside_working_hours(self, _now, _google, _human):
        self.assertEqual(self.book(start="2030-01-07T03:00:00Z").status_code, 409)

    def test_rejects_unknown_timezone(self, _now, _google, _human):
        self.assertEqual(self.book(timezone="Mars/Olympus").status_code, 400)
