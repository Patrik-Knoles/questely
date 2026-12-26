"use client";

import { useEffect, useMemo, useState, useSyncExternalStore, type FormEvent } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ArrowLeft, CalendarCheck, CalendarDays, ChevronLeft, ChevronRight, Clock, Globe, Loader2, Video, X } from "lucide-react";
import { cn } from "@/lib/utils";
import HumanCheck, { humanFields } from "@/components/HumanCheck";

/* Booking pop-up, after Calendly's flow: pick a day and time, enter details
 * (plus guests), confirmation. Opens over the current page from any link to
 * "#book", so buttons need no imports. Slots and bookings come from the Django
 * `bookings` app via the /api rewrite in next.config.ts; Google Calendar sends
 * the invites (backend/bookings/google_calendar.py). */

const HASH = "#book";
const EVENT = {
  title: "Discovery call",
  minutes: 30,
  description:
    "A 30-minute call to talk through your project, goals and timeline. We come prepared with questions and you leave with clear next steps.",
};
const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const MONTHS_AHEAD = 2; // matches MAX_DAYS_AHEAD (60) in backend/bookings/availability.py

type Step = "pick" | "details" | "done";
type Month = { y: number; m: number }; // m: 0–11
type Result = { start: string; end: string; invite_sent: boolean };

// --- hash as the open/closed state -------------------------------------------
const subscribe = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};
const isOpenNow = () => window.location.hash === HASH;
function closeHash() {
  history.replaceState(null, "", location.pathname + location.search);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

// --- time-zone aware formatting ----------------------------------------------
const pad = (n: number) => String(n).padStart(2, "0");
const keyOf = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
const dayKey = (iso: string, tz: string) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso));
const fmtTime = (iso: string, tz: string) =>
  new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "numeric", minute: "2-digit" }).format(new Date(iso)).toLowerCase().replace(" ", "");
const fmtDay = (iso: string, tz: string) =>
  new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(new Date(iso));
const todayIn = (tz: string): Month & { key: string } => {
  const [y, m, d] = dayKey(new Date().toISOString(), tz).split("-").map(Number);
  return { y, m: m - 1, key: keyOf(y, m - 1, d) };
};
const shift = ({ y, m }: Month, by: number): Month => ({ y: y + Math.floor((m + by) / 12), m: (((m + by) % 12) + 12) % 12 });
const monthKey = ({ y, m }: Month) => `${y}-${m}`;

export default function BookingModal() {
  const open = useSyncExternalStore(subscribe, isOpenNow, () => false);
  return open ? createPortal(<Booking />, document.body) : null;
}

/** Mounted fresh each time the pop-up opens, so every booking starts clean. */
function Booking() {
  const [tz, setTz] = useState(() => Intl.DateTimeFormat().resolvedOptions().timeZone);
  const today = todayIn(tz);
  const [view, setView] = useState<Month>({ y: today.y, m: today.m });
  const [slotCache, setSlotCache] = useState<Record<string, string[] | "error">>({});
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [step, setStep] = useState<Step>("pick");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [showGuests, setShowGuests] = useState(false);
  const [checkKey, setCheckKey] = useState(0); // bump to get a fresh single-use Turnstile token

  // Scroll lock + Esc while open.
  useEffect(() => {
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeHash();
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  // Slots for the visible month (one day of padding each side covers any
  // time-zone offset between the visitor and the studio).
  const mk = monthKey(view);
  useEffect(() => {
    if (slotCache[mk]) return;
    const first = new Date(Date.UTC(view.y, view.m, 0)).toISOString().slice(0, 10);
    const last = new Date(Date.UTC(view.y, view.m + 1, 1)).toISOString().slice(0, 10);
    let live = true;
    fetch(`/api/bookings/slots?start=${first}&end=${last}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d: { slots: string[] }) => live && setSlotCache((c) => ({ ...c, [mk]: d.slots })))
      .catch(() => live && setSlotCache((c) => ({ ...c, [mk]: "error" })));
    return () => {
      live = false;
    };
  }, [mk, view, slotCache]);

  const monthSlots = slotCache[mk];
  const byDay = useMemo(() => {
    const map = new Map<string, string[]>();
    if (Array.isArray(monthSlots))
      for (const s of monthSlots) {
        const k = dayKey(s, tz);
        map.set(k, [...(map.get(k) ?? []), s]);
      }
    return map;
  }, [monthSlots, tz]);

  const daysInMonth = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate();
  const lead = new Date(Date.UTC(view.y, view.m, 1)).getUTCDay();
  const atStart = view.y === today.y && view.m === today.m;
  const atEnd = monthKey(view) === monthKey(shift(today, MONTHS_AHEAD));
  const monthLabel = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(view.y, view.m, 1)));
  const daySlots = day ? (byDay.get(day) ?? []) : [];
  const timeZones = useMemo(() => Intl.supportedValuesOf("timeZone"), []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!slot) return;
    const f = new FormData(e.currentTarget);
    const guests = String(f.get("guests") ?? "")
      .split(/[\s,;]+/)
      .filter(Boolean);
    if (guests.length > 10) return setFormError("You can add up to 10 guests.");
    const bad = guests.find((g) => !/^\S+@\S+\.\S+$/.test(g));
    if (bad) return setFormError(`“${bad}” isn’t a valid email address.`);
    const human = humanFields(f);
    if (!human.turnstile_token) return setFormError("Please confirm you’re human first.");

    setSubmitting(true);
    setFormError(null);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: f.get("name"), email: f.get("email"), guests, notes: f.get("notes"), start: slot, timezone: tz, ...human }),
      });
      if (res.status === 201) {
        setResult(await res.json());
        setStep("done");
      } else if (res.status === 409) {
        // Taken meanwhile: refresh this month and send them back to pick again.
        setSlotCache((c) => Object.fromEntries(Object.entries(c).filter(([k]) => k !== mk)));
        setSlot(null);
        setStep("pick");
        setFormError("That time was just booked by someone else. Please pick another.");
      } else if (res.status === 429) {
        setFormError("Too many booking attempts. Please try again later.");
      } else {
        const detail = (await res.json().catch(() => ({}))).detail;
        setFormError(typeof detail === "string" ? detail : "Please check your details and try again.");
      }
    } catch {
      setFormError("We couldn’t reach the booking service. Please try again.");
    } finally {
      setSubmitting(false);
      setCheckKey((k) => k + 1);
    }
  }

  const when = slot ? `${fmtTime(slot, tz)} – ${fmtTime(new Date(new Date(slot).getTime() + EVENT.minutes * 60000).toISOString(), tz)}, ${fmtDay(slot, tz)}` : "";

  return (
    <div className="fixed inset-0 z-[997] flex items-center justify-center bg-forest-black/40 p-3 backdrop-blur-sm sm:p-6" onClick={closeHash}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Book a discovery call"
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[calc(100dvh-1.5rem)] w-full max-w-[1000px] flex-col overflow-y-auto rounded-2xl bg-white shadow-[0_24px_80px_-20px_rgba(4,52,44,0.45)] sm:max-h-[calc(100dvh-3rem)] md:flex-row md:overflow-hidden"
      >
        <button
          type="button"
          onClick={closeHash}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 flex size-9 items-center justify-center rounded-full text-charcoal/60 transition hover:bg-mint hover:text-jade"
        >
          <X className="size-5" />
        </button>

        {/* Event summary (Calendly's left panel) */}
        <aside className="shrink-0 border-b border-border p-6 md:w-[300px] md:border-r md:border-b-0 md:p-7">
          {step === "details" && (
            <button
              type="button"
              onClick={() => setStep("pick")}
              aria-label="Back"
              className="mb-5 flex size-10 items-center justify-center rounded-full border border-border text-jade transition hover:border-jade"
            >
              <ArrowLeft className="size-5" />
            </button>
          )}
          <Image src="/questely-icon.png" alt="" width={36} height={36} className="rounded-lg" />
          <p className="mt-4 text-sm font-semibold text-charcoal/60">Questely</p>
          <h2 className="mt-1 text-[1.625rem] leading-tight text-forest-black">{EVENT.title}</h2>
          <ul className="mt-5 space-y-3 text-sm font-medium text-charcoal/75">
            <li className="flex items-center gap-2.5">
              <Clock className="size-[18px] text-jade" /> {EVENT.minutes} min
            </li>
            <li className="flex items-center gap-2.5">
              <Video className="size-[18px] text-jade" /> Google Meet
            </li>
            {slot && step !== "pick" && (
              <li className="flex items-start gap-2.5 text-forest-black">
                <CalendarDays className="mt-0.5 size-[18px] shrink-0 text-jade" /> {when}
              </li>
            )}
            {step !== "pick" && (
              <li className="flex items-center gap-2.5">
                <Globe className="size-[18px] text-jade" /> {tz.replace(/_/g, " ")}
              </li>
            )}
          </ul>
          {step === "pick" && <p className="mt-5 text-sm leading-relaxed text-charcoal/70">{EVENT.description}</p>}
        </aside>

        {/* Step content */}
        <div className="min-w-0 flex-1 p-6 md:overflow-y-auto md:p-7">
          {step === "pick" && (
            <>
              <h3 className="text-xl font-bold text-forest-black">Select a date &amp; time</h3>
              <div className="mt-5"><HumanCheck key={checkKey} /></div>
              {formError && <p className="mt-3 rounded-lg bg-mint/70 px-3 py-2 text-sm text-forest">{formError}</p>}
              <div className="mt-5 flex flex-col gap-6 lg:flex-row">
                {/* Month calendar */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-center gap-6">
                    <button type="button" aria-label="Previous month" disabled={atStart} onClick={() => setView(shift(view, -1))} className="flex size-9 items-center justify-center rounded-full text-jade transition hover:bg-mint disabled:text-charcoal/25 disabled:hover:bg-transparent">
                      <ChevronLeft className="size-5" />
                    </button>
                    <span className="w-40 text-center text-[15px] font-semibold text-forest-black">{monthLabel}</span>
                    <button type="button" aria-label="Next month" disabled={atEnd} onClick={() => setView(shift(view, 1))} className="flex size-9 items-center justify-center rounded-full text-jade transition hover:bg-mint disabled:text-charcoal/25 disabled:hover:bg-transparent">
                      <ChevronRight className="size-5" />
                    </button>
                  </div>
                  <div className="mt-4 grid grid-cols-7 text-center text-[11px] font-semibold tracking-wide text-charcoal/55">
                    {WEEKDAYS.map((d) => (
                      <span key={d} className="py-2">{d}</span>
                    ))}
                  </div>
                  <div className="relative grid grid-cols-7 place-items-center gap-y-1.5">
                    {Array.from({ length: lead }, (_, i) => <span key={`b${i}`} />)}
                    {Array.from({ length: daysInMonth }, (_, i) => {
                      const k = keyOf(view.y, view.m, i + 1);
                      const available = byDay.has(k);
                      return (
                        <button
                          key={k}
                          type="button"
                          disabled={!available}
                          onClick={() => {
                            setDay(k);
                            setSlot(null);
                          }}
                          aria-pressed={day === k}
                          className={cn(
                            "relative flex size-[clamp(2.25rem,9vw,2.75rem)] items-center justify-center rounded-full text-[15px] transition",
                            day === k
                              ? "bg-jade font-bold text-white"
                              : available
                                ? "bg-mint font-bold text-jade hover:bg-jade/20"
                                : "text-charcoal/35",
                          )}
                        >
                          {i + 1}
                          {k === today.key && <span className={cn("absolute bottom-1 size-1 rounded-full", day === k ? "bg-white" : "bg-current")} />}
                        </button>
                      );
                    })}
                    {!monthSlots && (
                      <div className="absolute inset-0 flex items-center justify-center bg-white/60">
                        <Loader2 className="size-6 animate-spin text-jade" />
                      </div>
                    )}
                  </div>
                  {monthSlots === "error" && (
                    <p className="mt-4 text-sm text-charcoal/70">
                      Booking is unavailable right now. Email{" "}
                      <a href="mailto:no-reply@questely.com" className="font-semibold text-jade underline">no-reply@questely.com</a>{" "}
                      and we&rsquo;ll find a time.
                    </p>
                  )}
                  {Array.isArray(monthSlots) && byDay.size === 0 && (
                    <button type="button" onClick={() => !atEnd && setView(shift(view, 1))} className="mt-4 w-full rounded-lg bg-mint/60 px-3 py-2 text-sm font-medium text-forest">
                      No times left this month. {!atEnd && "See next month →"}
                    </button>
                  )}

                  <label className="mt-6 block text-sm font-semibold text-forest-black">
                    Time zone
                    <span className="mt-2 flex items-center gap-2 rounded-lg border border-border px-3 py-2 font-normal text-charcoal/80 focus-within:border-jade">
                      <Globe className="size-4 shrink-0 text-jade" />
                      <select value={tz} onChange={(e) => {
                          setTz(e.target.value);
                          setDay(null);
                          setSlot(null);
                        }} className="w-full min-w-0 bg-transparent text-sm outline-none">
                        {timeZones.map((z) => (
                          <option key={z} value={z}>{z.replace(/_/g, " ")}</option>
                        ))}
                      </select>
                    </span>
                  </label>
                </div>

                {/* Times for the chosen day */}
                {day && (
                  <div className="lg:w-[210px]">
                    <p className="text-[15px] font-semibold text-forest-black">{fmtDay(daySlots[0] ?? `${day}T12:00:00Z`, tz).replace(/, \d{4}$/, "")}</p>
                    <div className="mt-4 grid max-h-[22rem] grid-cols-2 gap-2 overflow-y-auto pr-1 thin-scrollbar lg:grid-cols-1">
                      {daySlots.map((s) =>
                        slot === s ? (
                          <div key={s} className="col-span-2 grid grid-cols-2 gap-2 lg:col-span-1">
                            <span className="flex items-center justify-center rounded-lg bg-charcoal/80 py-3 text-sm font-semibold text-white">{fmtTime(s, tz)}</span>
                            <button type="button" onClick={() => { setFormError(null); setStep("details"); }} className="rounded-lg bg-jade py-3 text-sm font-semibold text-white transition hover:bg-forest">
                              Next
                            </button>
                          </div>
                        ) : (
                          <button key={s} type="button" onClick={() => setSlot(s)} className="rounded-lg border border-jade/40 py-3 text-sm font-semibold text-jade transition hover:border-jade hover:border-2">
                            {fmtTime(s, tz)}
                          </button>
                        ),
                      )}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          {step === "details" && (
            <form onSubmit={submit} className="max-w-md">
              <h3 className="text-xl font-bold text-forest-black">Enter details</h3>
              <label className="mt-5 block text-sm font-semibold text-forest-black">
                Name <span className="text-jade">*</span>
                <input name="name" required maxLength={150} autoComplete="name" className="mt-2 w-full rounded-lg border border-border px-3 py-2.5 text-[15px] font-normal outline-none focus:border-jade" />
              </label>
              <label className="mt-4 block text-sm font-semibold text-forest-black">
                Email <span className="text-jade">*</span>
                <input name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-lg border border-border px-3 py-2.5 text-[15px] font-normal outline-none focus:border-jade" />
              </label>
              {showGuests ? (
                <label className="mt-4 block text-sm font-semibold text-forest-black">
                  Guest email(s)
                  <textarea name="guests" rows={2} placeholder="name@company.com, another@company.com" className="mt-2 w-full resize-none rounded-lg border border-border px-3 py-2.5 text-[15px] font-normal outline-none focus:border-jade" />
                  <span className="mt-1 block text-xs font-normal text-charcoal/60">Notify up to 10 additional guests of the scheduled event.</span>
                </label>
              ) : (
                <button type="button" onClick={() => setShowGuests(true)} className="mt-4 rounded-full border border-jade/40 px-4 py-1.5 text-sm font-semibold text-jade transition hover:border-jade">
                  Add guests
                </button>
              )}
              <label className="mt-4 block text-sm font-semibold text-forest-black">
                Anything that will help us prepare?
                <textarea name="notes" rows={4} maxLength={2000} className="mt-2 w-full resize-none rounded-lg border border-border px-3 py-2.5 text-[15px] font-normal outline-none focus:border-jade" />
              </label>
              {formError && <p className="mt-3 text-sm font-medium text-red-700">{formError}</p>}
              <button type="submit" disabled={submitting} className="mt-6 inline-flex items-center gap-2 rounded-full bg-jade px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-forest disabled:opacity-70">
                {submitting && <Loader2 className="size-4 animate-spin" />}
                Schedule event
              </button>
            </form>
          )}

          {step === "done" && result && (
            <div className="flex flex-col items-center py-6 text-center md:py-10">
              <span className="flex size-14 items-center justify-center rounded-full bg-mint text-jade">
                <CalendarCheck className="size-7" />
              </span>
              <h3 className="mt-5 text-2xl font-bold text-forest-black">You&rsquo;re scheduled</h3>
              <p className="mt-2 max-w-sm text-[15px] text-charcoal/70">
                {result.invite_sent
                  ? "A calendar invitation with the Google Meet link has been sent to your email address."
                  : "We’ve got your booking. The calendar invitation with the meeting link will follow by email shortly."}
              </p>
              <div className="mt-6 w-full max-w-sm rounded-xl border border-border p-5 text-left text-sm">
                <p className="font-bold text-forest-black">{EVENT.title}</p>
                <p className="mt-3 flex items-start gap-2.5 text-charcoal/80"><CalendarDays className="mt-0.5 size-4 shrink-0 text-jade" />{when}</p>
                <p className="mt-2 flex items-center gap-2.5 text-charcoal/80"><Globe className="size-4 text-jade" />{tz.replace(/_/g, " ")}</p>
                <p className="mt-2 flex items-center gap-2.5 text-charcoal/80"><Video className="size-4 text-jade" />Google Meet</p>
              </div>
              <button type="button" onClick={closeHash} className="mt-6 rounded-full bg-jade px-6 py-2.5 text-[15px] font-semibold text-white transition hover:bg-forest">
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
