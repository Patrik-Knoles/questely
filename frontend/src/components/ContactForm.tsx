"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "@/components/animate-ui/icons/arrow-right";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";
import SocialLinks from "@/components/SocialLinks";
import HumanCheck, { humanFields } from "@/components/HumanCheck";
import { gooeyToast } from "goey-toast";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = "Tell us your name.";
  if (!data.email.trim()) errors.email = "Email is required.";
  else if (!EMAIL_RE.test(data.email)) errors.email = "That email doesn't look right.";
  if (!data.subject.trim()) errors.subject = "Give it a subject.";
  if (!data.message.trim()) errors.message = "Tell us what you're building.";
  else if (data.message.trim().length < 10) errors.message = "A bit more detail helps.";
  return errors;
}

export default function ContactForm() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [checkKey, setCheckKey] = useState(0); // bump to get a fresh single-use Turnstile token

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const values: FormState = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      subject: String(data.get("subject") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstError = Object.values(nextErrors)[0];
      gooeyToast.error("Check the form", { description: firstError });
      return;
    }

    const human = humanFields(data);
    if (!human.turnstile_token) {
      gooeyToast.error("Check the form", { description: "Please confirm you're human first." });
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, ...human }),
      });
      if (!res.ok) {
        const detail = (await res.json().catch(() => ({}))).detail;
        throw new Error(
          typeof detail === "string" ? detail :
          res.status === 429
            ? "Too many messages. Please try again in a little while."
            : res.status === 400
              ? "Some details look off. Check the form and try again."
              : "We couldn't send your message. Please try again shortly."
        );
      }
      setStatus("sent");
      gooeyToast.success("Message sent", {
        description: "Check your inbox for a confirmation. We'll reply within 24-48 hours.",
      });
      form.reset();
    } catch (err) {
      setStatus("idle");
      gooeyToast.error("Message not sent", {
        description: err instanceof TypeError
          ? "We couldn't reach the server. Email no-reply@questely.com instead."
          : (err as Error).message,
      });
    } finally {
      setCheckKey((k) => k + 1);
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 bg-white py-16">
      <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
        <div className="grid items-start gap-10 sm:grid-cols-2">
          <div>
            <span className="text-sm font-bold tracking-wide text-jade">Get In Touch</span>
            <h2 className="mt-4 text-[clamp(1.5rem,6.5vw,2.25rem)] leading-[1.1] text-forest-black">
              Tell us what you&rsquo;re building.
            </h2>
            <p className="mt-5 max-w-md text-[clamp(0.9375rem,3vw,1.125rem)] text-charcoal/70">
              Send the short version, we&rsquo;ll reply with next steps, not a sales pitch.
            </p>
            <SocialLinks className="mt-5" variant="light" />
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" placeholder="Your name" aria-invalid={!!errors.name} />
              {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" placeholder="you@company.com" aria-invalid={!!errors.email} />
                {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" name="subject" placeholder="What's this about?" aria-invalid={!!errors.subject} />
                {errors.subject && <p className="text-xs text-destructive">{errors.subject}</p>}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">What are you dealing with?</Label>
              <Textarea id="message" name="message" placeholder="Tell us about the project…" rows={5} aria-invalid={!!errors.message} />
              {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
            </div>
            <HumanCheck key={checkKey} />
            <AnimateIcon animateOnHover>
              <Button
                type="submit"
                disabled={status === "sending"}
                className="w-full gap-1.5 rounded-full bg-forest-black py-6 font-display text-sm font-bold text-white transition hover:bg-jade sm:w-auto"
              >
                {status === "sending" ? "Sending…" : status === "sent" ? "Message sent" : "Send message"} <ArrowRightIcon size={16} />
              </Button>
            </AnimateIcon>
          </form>
        </div>
      </div>
    </section>
  );
}
