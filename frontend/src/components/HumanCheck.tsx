"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";

// Cloudflare Turnstile ("Verify you are human") plus a honeypot field. Place inside a <form>:
// the widget adds a hidden `cf-turnstile-response` input, read it with FormData.
// Tokens are single-use: remount (change `key`) after every submit to get a fresh one.
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "1x00000000000000000000AA"; // Cloudflare's always-pass test key

type TurnstileApi = { render(el: HTMLElement, opts: Record<string, unknown>): string; remove(id: string): void };
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

/** Returns the Turnstile token and honeypot value from a form, ready to send to Django. */
export function humanFields(form: FormData) {
  return { turnstile_token: String(form.get("cf-turnstile-response") ?? ""), website: String(form.get("website") ?? "") };
}

export default function HumanCheck() {
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);

  function render() {
    if (!box.current || widget.current || !window.turnstile) return;
    widget.current = window.turnstile.render(box.current, { sitekey: SITE_KEY, theme: "light", size: "flexible" });
  }

  useEffect(() => {
    render(); // script already loaded by an earlier mount
    return () => {
      if (widget.current) window.turnstile?.remove(widget.current);
      widget.current = null;
    };
  }, []);

  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" onReady={render} />
      <div ref={box} className="min-h-[65px]" />
      {/* Honeypot: off-screen and skipped by keyboard and screen readers, so only bots fill it. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="fixed -left-[9999px] size-px opacity-0" />
    </>
  );
}
