"""ASGI config for the Questely API. Not used in v1 (Gunicorn/WSGI), kept
for parity in case async views are needed later."""

import os

from django.core.asgi import get_asgi_application

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")

application = get_asgi_application()
