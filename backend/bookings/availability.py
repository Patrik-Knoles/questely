"""When calls can be booked. Edit the constants to change the schedule."""

from datetime import date, datetime, time, timedelta
from zoneinfo import ZoneInfo

from django.utils import timezone

TZ = ZoneInfo("Africa/Lagos")  # the studio's working hours are set in this zone
DURATION = timedelta(minutes=30)
WORKDAYS = {0, 1, 2, 3, 4}  # Monday–Friday
DAY_START, DAY_END = time(9), time(17)
MIN_NOTICE = timedelta(hours=12)
MAX_DAYS_AHEAD = 60


def candidate_slots(first: date, last: date):
    """Every slot start inside working hours between two dates (studio time),
    respecting minimum notice and how far ahead booking is open."""
    now = timezone.now()
    earliest, latest = now + MIN_NOTICE, now + timedelta(days=MAX_DAYS_AHEAD)
    day = first
    while day <= last:
        if day.weekday() in WORKDAYS:
            slot = datetime.combine(day, DAY_START, TZ)
            close = datetime.combine(day, DAY_END, TZ)
            while slot + DURATION <= close:
                if earliest <= slot <= latest:
                    yield slot
                slot += DURATION
        day += timedelta(days=1)


def free_slots(first: date, last: date, busy):
    """candidate_slots minus anything overlapping a (start, end) busy range."""
    return [
        s for s in candidate_slots(first, last)
        if not any(s < b_end and s + DURATION > b_start for b_start, b_end in busy)
    ]
