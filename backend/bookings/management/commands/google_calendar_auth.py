import os

from django.core.management.base import BaseCommand, CommandError
from google_auth_oauthlib.flow import InstalledAppFlow

from bookings.google_calendar import SCOPES


class Command(BaseCommand):
    help = "One-time: sign in to the studio Google account and print GOOGLE_REFRESH_TOKEN."

    def handle(self, *args, **options):
        client_id = os.environ.get("GOOGLE_CLIENT_ID")
        client_secret = os.environ.get("GOOGLE_CLIENT_SECRET")
        if not (client_id and client_secret):
            raise CommandError(
                "Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET first "
                "(Google Cloud console > Credentials > OAuth client ID, type Desktop app)."
            )
        flow = InstalledAppFlow.from_client_config(
            {
                "installed": {
                    "client_id": client_id,
                    "client_secret": client_secret,
                    "auth_uri": "https://accounts.google.com/o/oauth2/auth",
                    "token_uri": "https://oauth2.googleapis.com/token",
                }
            },
            SCOPES,
        )
        creds = flow.run_local_server(port=0, access_type="offline", prompt="consent")
        self.stdout.write(self.style.SUCCESS("Add this to the backend environment:"))
        self.stdout.write(f"GOOGLE_REFRESH_TOKEN={creds.refresh_token}")
