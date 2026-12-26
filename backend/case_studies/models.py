from django.db import models
from django.utils.text import slugify


class CaseStudy(models.Model):
    """A single entry in the 'case ledger' (see DESIGN.md — deliberately not
    an auto-rotating carousel, manually paged, one case in full view)."""

    class Market(models.TextChoices):
        LOCAL = "local", "Local (₦)"
        INTERNATIONAL = "international", "International ($)"

    class Category(models.TextChoices):
        SOFTWARE = "software", "Software"
        OPERATIONS = "operations", "Operations"
        BRANDING = "branding", "Branding"

    market = models.CharField(max_length=20, choices=Market.choices)
    category = models.CharField(
        max_length=20, choices=Category.choices, default=Category.SOFTWARE
    )
    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True, blank=True)
    tag = models.CharField(
        max_length=120, help_text="e.g. 'Identity + Build', 'VA / Operations'"
    )
    client_name = models.CharField(max_length=150, blank=True)
    stack = models.CharField(
        max_length=200, blank=True, help_text="e.g. 'Full-stack e-commerce'"
    )
    timeline = models.CharField(max_length=100, blank=True, help_text="e.g. '8 weeks'")
    description = models.TextField()
    quote = models.TextField(
        blank=True, help_text="Optional client quote shown in the case ledger."
    )
    order = models.PositiveIntegerField(
        default=0, help_text="Lower numbers appear first in the case ledger."
    )
    published_at = models.DateField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["order", "-published_at"]
        verbose_name_plural = "case studies"

    def __str__(self):
        return f"{self.title} ({self.get_market_display()})"

    def save(self, *args, **kwargs):
        if not self.slug:
            base = slugify(self.title)
            slug = base
            i = 2
            while CaseStudy.objects.filter(slug=slug).exclude(pk=self.pk).exists():
                slug = f"{base}-{i}"
                i += 1
            self.slug = slug
        super().save(*args, **kwargs)
