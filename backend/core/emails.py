"""Contact form email: notify the studio, auto-reply to the sender from no-reply."""

import random
from email.utils import formataddr
from html import escape

from django.conf import settings
from django.core.mail import EmailMultiAlternatives
from django.template.loader import render_to_string

QUOTES = [
    "Every great thing starts as a conversation and ends as something built.",
    "The best time to build something great was yesterday. The second best time is now.",
    "Simplicity is the ultimate sophistication.",
    "Build something 100 people love, not something 1 million people kind of like.",
    "Great work is the intersection of what you love, what you’re good at, and what the world needs.",
    "Strive not to be a success, but rather to be of value. — Albert Einstein",
    "First, solve the problem. Then, write the code.",
]


def send_admin_notification(name: str, email: str, subject: str, message: str) -> None:
    rows = "".join(
        f"<p><strong>{label}:</strong> {escape(value)}</p>"
        for label, value in (("Name", name), ("Email", email), ("Subject", subject))
    )
    body = escape(message).replace("\n", "<br>")
    mail = EmailMultiAlternatives(
        subject=f"New contact form submission from: {name}",
        body=f"Name: {name}\nEmail: {email}\nSubject: {subject}\n\n{message}",
        from_email=settings.DEFAULT_FROM_EMAIL,
        to=[settings.CONTACT_TO],
        cc=[settings.CONTACT_CC] if settings.CONTACT_CC else [],
        reply_to=[formataddr((name, email))],
    )
    mail.attach_alternative(
        f"<h2>New message from questely.com</h2>{rows}<p><strong>Message:</strong><br>{body}</p>",
        "text/html",
    )
    mail.send()


def send_client_auto_response(name: str, email: str, subject: str) -> None:
    mail = EmailMultiAlternatives(
        subject="We received your message",
        body=(
            f"Hi {name},\n\nThanks for reaching out about \"{subject}\". Your message is with the team "
            "and you'll get a real reply within 24-48 hours.\n\nReply to this email with any extra "
            f"detail on timeline, budget or scope.\n\nQuestely\n{settings.SITE_URL}"
        ),
        from_email=settings.DEFAULT_FROM_EMAIL,
        to=[formataddr((name, email))],
        reply_to=[settings.CONTACT_TO],
    )
    mail.attach_alternative(auto_response_html(name, subject), "text/html")
    mail.send()


def auto_response_html(name: str, subject: str) -> str:
    return render_to_string("emails/enquiry_ack.html", {
        "first_name": name.split()[0] if name.split() else name,
        "subject": subject,
        "quote": random.choice(QUOTES),
        "work_url": f"{settings.SITE_URL}/work",
        "site": settings.SITE_URL,
        "asset_base": f"{settings.SITE_URL}/email",
        "contact": settings.CONTACT_TO,
    })
