from unittest.mock import patch

from django.core import mail
from django.core.cache import cache
from django.test import TestCase, override_settings


@patch("core.human.requests.post", **{"return_value.json.return_value": {"success": True}})
@override_settings(EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend", SITE_URL="http://testserver-site")
class ContactTests(TestCase):
    def setUp(self):
        cache.clear()  # throttle state

    def test_sends_notification_and_auto_response(self, _human):
        r = self.client.post("/api/contact/", {
            "name": "Ada <b>Lovelace</b>\nBcc: x@evil.com", "email": "ada@example.com",
            "subject": "New <script>site</script>", "message": "We need a brand and a website.", "turnstile_token": "t",
        }, content_type="application/json")
        self.assertEqual(r.status_code, 201)
        admin, auto = mail.outbox
        self.assertEqual(admin.to, ["no-reply@questely.com"])
        self.assertEqual(admin.cc, [])
        self.assertIn("ada@example.com", admin.reply_to[0])
        self.assertNotIn("\n", admin.subject)
        self.assertIn("no-reply@questely.com", admin.from_email)
        self.assertIn("no-reply@questely.com", auto.from_email)
        self.assertIn("ada@example.com", auto.to[0])
        self.assertEqual(auto.reply_to, ["no-reply@questely.com"])
        html = auto.alternatives[0][0]
        self.assertIn("Hi Ada,", html)
        self.assertIn("&lt;script&gt;site", html)
        self.assertIn("http://testserver-site/email/mark-jade.png", html)
        self.assertNotIn("<script>", html)

    def test_rejects_bad_input(self, _human):
        r = self.client.post("/api/contact/", {"name": "A", "email": "nope", "subject": "", "message": "hi", "turnstile_token": "t"},
                             content_type="application/json")
        self.assertEqual(r.status_code, 400)
        self.assertEqual(set(r.json()), {"email", "subject", "message"})
        self.assertEqual(mail.outbox, [])

    def test_blocks_bots(self, human):
        ok = {"name": "Ada", "email": "ada@example.com", "subject": "Hi", "message": "We need a website."}
        post = lambda extra: self.client.post("/api/contact/", {**ok, **extra}, content_type="application/json")
        self.assertEqual(post({}).status_code, 400)  # no token
        self.assertEqual(post({"turnstile_token": "t", "website": "spam.com"}).status_code, 400)  # honeypot
        human.return_value.json.return_value = {"success": False}
        self.assertEqual(post({"turnstile_token": "forged"}).status_code, 400)  # Cloudflare says no
        self.assertEqual(mail.outbox, [])
