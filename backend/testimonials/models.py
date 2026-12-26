from django.db import models


class Testimonial(models.Model):
    """Standalone client quotes (distinct from the inline quote on a
    CaseStudy) — e.g. from clients without a full case-study writeup yet.
    Displayed as a static grid, not an auto-rotating carousel (see
    DESIGN.md — the carousel pattern was deliberately rejected)."""

    class Market(models.TextChoices):
        LOCAL = "local", "Local (₦)"
        INTERNATIONAL = "international", "International ($)"

    market = models.CharField(max_length=20, choices=Market.choices)
    client_name = models.CharField(max_length=150)
    company = models.CharField(max_length=150, blank=True)
    quote = models.TextField()
    order = models.PositiveIntegerField(default=0)
    published_at = models.DateField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["order", "-published_at"]

    def __str__(self):
        return f"{self.client_name} ({self.get_market_display()})"
