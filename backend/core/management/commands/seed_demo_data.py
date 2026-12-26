from django.core.management.base import BaseCommand

from case_studies.models import CaseStudy

# Carried over verbatim from the previous static site's "What we've already
# built" sections (SITE/local.html, SITE/international.html, now deleted) —
# real, previously-published, anonymized project descriptions. No testimonial
# quotes are seeded here: real client quotes still need to be collected (see
# ARCHITECTURE.md open items) — fabricating them would be dishonest content.
CASE_STUDIES = [
    {
        "market": CaseStudy.Market.LOCAL,
        "category": CaseStudy.Category.SOFTWARE,
        "title": "From notebook orders to a full online store",
        "tag": "Retail · Health & Wellness",
        "stack": "Full-stack e-commerce",
        "description": (
            "Replaced a manual, in-office ordering process with a full-stack "
            "e-commerce application — so the owner could take orders and manage "
            "inventory online instead of on paper."
        ),
        "order": 1,
    },
    {
        "market": CaseStudy.Market.LOCAL,
        "category": CaseStudy.Category.BRANDING,
        "title": "Brand identity, built alongside the product",
        "tag": "Identity + Build",
        "stack": "Brand identity + custom web application",
        "description": (
            "Full brand identity — naming direction, logo, guidelines — built "
            "alongside a custom web application, delivered as one connected "
            "project instead of separate vendors."
        ),
        "order": 2,
    },
    {
        "market": CaseStudy.Market.LOCAL,
        "category": CaseStudy.Category.BRANDING,
        "title": "From no online presence to a fully branded product",
        "tag": "Identity + Build",
        "stack": "Brand identity + custom web application",
        "description": (
            "Another business taken from 'no online presence' to a fully "
            "branded, custom-built digital product — one team, start to finish."
        ),
        "order": 3,
    },
    {
        "market": CaseStudy.Market.INTERNATIONAL,
        "category": CaseStudy.Category.OPERATIONS,
        "title": "Standing weekly operations support",
        "tag": "VA / Operations",
        "stack": "Inbox, scheduling & admin support",
        "description": (
            "Ongoing inbox, scheduling, and admin support for an international "
            "client sourced through direct project applications — handled as a "
            "standing weekly workload, not one-off tasks."
        ),
        "order": 1,
    },
]


class Command(BaseCommand):
    help = "Seed the database with the 4 real (anonymized) case studies from the previous site."

    def handle(self, *args, **options):
        created = 0
        for entry in CASE_STUDIES:
            _, was_created = CaseStudy.objects.get_or_create(
                title=entry["title"], defaults=entry
            )
            created += int(was_created)
        self.stdout.write(
            self.style.SUCCESS(
                f"Seeded {created} new case studies ({len(CASE_STUDIES)} total in fixture). "
                "Testimonials NOT seeded — real client quotes still need collecting, add via /admin."
            )
        )
