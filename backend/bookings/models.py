from django.db import models


class Booking(models.Model):
    """A discovery call booked from the site's booking pop-up. One booking per
    start time: the unique constraint is the double-booking guard, so two
    visitors racing for the same slot get one booking and one 409."""

    name = models.CharField(max_length=150)
    email = models.EmailField()
    guests = models.JSONField(default=list, blank=True, help_text="Extra attendee emails")
    notes = models.TextField(blank=True)
    start = models.DateTimeField(unique=True)
    end = models.DateTimeField()
    timezone = models.CharField(max_length=64, help_text="Visitor's time zone, for reference")
    google_event_id = models.CharField(max_length=255, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ("start",)

    def __str__(self):
        return f"{self.name} — {self.start:%Y-%m-%d %H:%M}"
