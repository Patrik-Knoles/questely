"use client";

import { useState } from "react";
import Link from "next/link";
import { ABOUT_ITEMS, RESOURCES_ITEMS, SERVICES_COLUMNS } from "./NavMenu";
import { IconMenu, IconClose } from "./icons";

const subItemClass = "block rounded-lg px-3 py-2 text-sm text-charcoal/80 hover:bg-stone hover:text-forest";

function Caret({ open }: { open: boolean }) {
  return (
    <svg
      width={12}
      height={12}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      className={`transition-transform ${open ? "rotate-180" : ""}`}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function Accordion({
  label,
  items,
  onNavigate,
}: {
  label: string;
  items: { label: string; href: string; heading?: boolean }[];
  onNavigate: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-border">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-3 text-sm font-semibold text-forest-black"
        aria-expanded={open}
      >
        {label}
        <Caret open={open} />
      </button>
      {open && (
        <ul className="space-y-1 pb-3">
          {items.map((item, i) =>
            item.heading ? (
              // Group heading (Services): same jade uppercase label as the
              // desktop mega-menu column header; its items indent beneath it.
              <li key={item.label} className={i > 0 ? "pt-3" : undefined}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className="block px-3 py-1 text-[11px] font-semibold tracking-wide text-jade uppercase hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ) : (
              <li key={item.label} className={items.some((x) => x.heading) ? "ml-3 border-l border-border" : undefined}>
                <Link href={item.href} className={subItemClass} onClick={onNavigate}>
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>
      )}
    </div>
  );
}

/** Hamburger + slide-down panel. Desktop nav (4 links + mega-menu + 2 CTA
 * buttons) needs real width — it only unhides at `lg` (1024px), so this
 * covers phone AND tablet, not just phone. */
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const servicesItems = SERVICES_COLUMNS.flatMap((col) => [
    { label: col.heading, href: col.href, heading: true },
    ...col.items,
  ]);

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Menu"
        className="flex h-[clamp(1.75rem,8vw,2.25rem)] w-[clamp(1.75rem,8vw,2.25rem)] shrink-0 items-center justify-center text-forest-black"
      >
        {open ? <IconClose /> : <IconMenu />}
      </button>

      {open && (
        <div className="fixed inset-x-0 top-[72px] z-40 max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-border bg-white px-6 py-4 shadow-lg">
          <Accordion label="About" items={ABOUT_ITEMS} onNavigate={close} />
          <Accordion label="Services" items={servicesItems} onNavigate={close} />

          <Link
            href="/work"
            onClick={close}
            className="block border-b border-border py-3 text-sm font-semibold text-forest-black"
          >
            Work
          </Link>
          <Link
            href="/pricing"
            onClick={close}
            className="block border-b border-border py-3 text-sm font-semibold text-forest-black"
          >
            Pricing
          </Link>

          <Accordion label="Resources" items={RESOURCES_ITEMS} onNavigate={close} />

          <div className="mt-4 flex flex-col gap-2">
            <a
              href="#book"
              onClick={close}
              className="rounded-full bg-jade px-4 py-2 text-center text-sm font-bold text-white"
            >
              Book a demo
            </a>
            <a
              href="#book"
              onClick={close}
              className="rounded-full bg-onyx px-4 py-2 text-center text-sm font-bold text-white"
            >
              Start a project
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
