"""Bot check for public forms: a honeypot field plus Cloudflare Turnstile."""
import requests
from django.conf import settings
from rest_framework.exceptions import ValidationError

VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify"
FAILED = {"detail": "Human verification failed. Please try again."}


def verify_human(request):
    """Raise 400 unless the request carries a valid Turnstile token and an empty honeypot."""
    if request.data.get("website"):  # hidden from people; bots fill every field
        raise ValidationError(FAILED)
    token = request.data.get("turnstile_token")
    if not isinstance(token, str) or not token:
        raise ValidationError(FAILED)
    try:
        r = requests.post(VERIFY_URL, data={"secret": settings.TURNSTILE_SECRET_KEY, "response": token}, timeout=10)
        ok = r.json().get("success") is True
    except (requests.RequestException, ValueError):
        ok = False  # fail closed: Cloudflare unreachable means no proof of a human
    if not ok:
        raise ValidationError(FAILED)
