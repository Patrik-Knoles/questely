"""Google Calendar: busy times (so hours booked elsewhere can't be picked) and
the event itself, which makes Google email a real invite to every attendee.

Off until these env vars are set (run `python manage.py google_calendar_auth`
once to get the refresh token):
GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REFRESH_TOKEN,
GOOGLE_CALENDAR_ID (default "primary").

Optional GOOGLE_HOST_EMAIL: when the signed-in account is a sender-only
address (e.g. no-reply@questely.com, so invites come "from" it), the host is
added to every call as a guest, and their calendar's busy times block slots
too (share the host calendar's free/busy with the sender account).
"""

import logging
import os
from datetime import datetime

from google.auth.transport.requests import AuthorizedSession
from google.oauth2.credentials import Credentials

log = logging.getLogger(__name__)
API = "https://www.googleapis.com/calendar/v3"
SCOPES = [
    "https://www.googleapis.com/auth/calendar.events",
    "https://www.googleapis.com/auth/calendar.freebusy",
]


def _calendar_id():
    return os.environ.get("GOOGLE_CALENDAR_ID", "primary")


def _host_email():
    return os.environ.get("GOOGLE_HOST_EMAIL", "").strip()


def _session():
    keys = ("GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET", "GOOGLE_REFRESH_TOKEN")
    if not all(os.environ.get(k) for k in keys):
        return None
    creds = Credentials(
        None,
        refresh_token=os.environ["GOOGLE_REFRESH_TOKEN"],
        client_id=os.environ["GOOGLE_CLIENT_ID"],
        client_secret=os.environ["GOOGLE_CLIENT_SECRET"],
        token_uri="https://oauth2.googleapis.com/token",
        scopes=SCOPES,
    )
    return AuthorizedSession(creds)


def busy_times(start, end):
    """(start, end) ranges already taken on the studio calendar. If Google is
    unreachable this returns [] and only site bookings block slots."""
    session = _session()
    if not session:
        return []
    calendars = [_calendar_id()] + ([_host_email()] if _host_email() else [])
    try:
        res = session.post(
            f"{API}/freeBusy",
            json={"timeMin": start.isoformat(), "timeMax": end.isoformat(), "items": [{"id": c} for c in calendars]},
            timeout=8,
        )
        res.raise_for_status()
        found = res.json()["calendars"]
        busy = [b for c in calendars for b in found.get(c, {}).get("busy", [])]
        return [(datetime.fromisoformat(b["start"]), datetime.fromisoformat(b["end"])) for b in busy]
    except Exception:
        log.exception("Google free/busy lookup failed")
        return []


def _description(booking):
    # Replies to a Google invite go to the organizer (the no-reply sender), so
    # point people at the host's real address instead.
    text = booking.notes or "Booked from the Questely website."
    if _host_email():
        text += f"\n\nQuestions or need to reschedule? Email {_host_email()}."
    return text


def create_event(booking):
    """Create the call with a Google Meet link; Google sends the invites
    (sendUpdates=all). Returns the event id, or "" if not configured/failed."""
    session = _session()
    if not session:
        return ""
    attendees = [{"email": booking.email, "displayName": booking.name}]
    attendees += [{"email": g} for g in booking.guests]
    if _host_email():
        attendees.append({"email": _host_email(), "responseStatus": "accepted"})
    body = {
        "summary": f"Questely discovery call with {booking.name}",
        "description": _description(booking),
        "start": {"dateTime": booking.start.isoformat()},
        "end": {"dateTime": booking.end.isoformat()},
        "attendees": attendees,
        "conferenceData": {
            "createRequest": {"requestId": f"booking-{booking.pk}", "conferenceSolutionKey": {"type": "hangoutsMeet"}}
        },
    }
    try:
        res = session.post(
            f"{API}/calendars/{_calendar_id()}/events",
            params={"conferenceDataVersion": 1, "sendUpdates": "all"},
            json=body,
            timeout=10,
        )
        res.raise_for_status()
        return res.json()["id"]
    except Exception:
        log.exception("Google Calendar event creation failed for booking %s", booking.pk)
        return ""
