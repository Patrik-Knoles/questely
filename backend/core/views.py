import logging
from smtplib import SMTPException

from rest_framework import serializers
from rest_framework.decorators import api_view, throttle_classes
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle

from . import emails
from .human import verify_human

log = logging.getLogger(__name__)


@api_view(["GET"])
def health(request):
    """Liveness check — used by deploy tooling, not the frontend."""
    return Response({"status": "ok", "service": "questely-api"})


class OneLine(serializers.CharField):
    """Collapses whitespace so a name/subject can't inject email headers."""

    def to_internal_value(self, data):
        return " ".join(super().to_internal_value(data).split())


class ContactSerializer(serializers.Serializer):
    name = OneLine(max_length=120)
    email = serializers.EmailField()
    subject = OneLine(max_length=200)
    message = serializers.CharField(min_length=10, max_length=5000)


class ContactThrottle(AnonRateThrottle):
    rate = "5/hour"


@api_view(["POST"])
@throttle_classes([ContactThrottle])
def contact(request):
    """POST /api/contact/ → email the studio, then auto-reply to the sender."""
    verify_human(request)
    s = ContactSerializer(data=request.data)
    s.is_valid(raise_exception=True)
    d = s.validated_data
    try:
        emails.send_admin_notification(d["name"], d["email"], d["subject"], d["message"])
    except (SMTPException, OSError):
        log.exception("Contact notification failed")
        return Response({"detail": "We couldn't send your message. Please try again shortly."}, status=502)
    try:
        emails.send_client_auto_response(d["name"], d["email"], d["subject"])
    except (SMTPException, OSError):
        log.exception("Contact auto-response failed")  # studio already has the message
    return Response({"ok": True}, status=201)
