"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/animate-ui/icons/arrow-right";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";

interface SimpleItem {
  label: string;
  href: string;
}

interface ServicesColumn {
  heading: string;
  href: string;
  items: SimpleItem[];
}

export const ABOUT_ITEMS: SimpleItem[] = [
  { label: "About Questely", href: "/about" },
  { label: "How We Work", href: "/about#how-we-work" },
  { label: "Contact", href: "/about#contact" },
];

export const RESOURCES_ITEMS: SimpleItem[] = [
  { label: "FAQ", href: "/faq" },
];

export const SERVICES_COLUMNS: ServicesColumn[] = [
  {
    heading: "Software Development",
    href: "/services/software-development",
    items: [
      { label: "Web Application Development", href: "/services/software-development#web" },
      { label: "Mobile Application Development", href: "/services/software-development#mobile" },
      { label: "Software Maintenance & Support", href: "/services/software-development#support" },
    ],
  },
  {
    heading: "Business Operations",
    href: "/services/business-operations",
    items: [
      { label: "Virtual Assistance & Admin Support", href: "/services/business-operations" },
      { label: "Automation & Workflow Engineering", href: "/services/business-operations" },
    ],
  },
  {
    heading: "Branding",
    href: "/services/branding",
    items: [
      { label: "Brand Identity & Logo Design", href: "/services/branding#identity" },
      { label: "Brand Guidelines & Style Systems", href: "/services/branding#guidelines" },
    ],
  },
];

const itemClass = "text-xs font-semibold tracking-wide uppercase";
const triggerClass = `nav-link ${itemClass} flex items-center gap-1 text-charcoal/70 transition-colors hover:text-jade`;
const subItemClass =
  "block rounded-lg px-3 py-2 text-sm text-charcoal/80 hover:bg-stone hover:text-forest";
const panelClass =
  "absolute left-1/2 top-full mt-3 -translate-x-1/2 rounded-2xl border border-black/8 bg-white p-5 text-left normal-case tracking-normal shadow-xl";

function Caret() {
  return (
    <svg width={10} height={10} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

/** Simple hover dropdown (About, Resources). */
function SimpleDropdown({ label, items }: { label: string; items: SimpleItem[] }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hide = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <div className="relative" onMouseEnter={show} onMouseLeave={hide}>
      <button className={triggerClass} aria-expanded={open}>
        {label}
        <Caret />
      </button>
      {open && (
        <div className={`${panelClass} w-56`}>
          <ul className="space-y-1">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={subItemClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/** 3-column mega-menu (Services). */
function ServicesMegaMenu() {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hide = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <div className="relative" onMouseEnter={show} onMouseLeave={hide}>
      <button className={triggerClass} aria-expanded={open}>
        Services
        <Caret />
      </button>
      {open && (
        <div className={`${panelClass} w-[560px]`}>
          <div className="grid grid-cols-3 gap-6">
            {SERVICES_COLUMNS.map((col) => (
              <div key={col.heading}>
                <Link
                  href={col.href}
                  className="block text-[11px] font-semibold tracking-wide text-jade hover:underline"
                >
                  {col.heading}
                </Link>
                <ul className="mt-3 space-y-1">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <Link href={item.href} className={subItemClass}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-5 border-t border-black/8 pt-3">
            <AnimateIcon animateOnHover>
              <Link href="/services" className="inline-flex items-center gap-1 text-xs font-bold text-forest hover:text-jade">
                View all services <ArrowRightIcon size={13} />
              </Link>
            </AnimateIcon>
          </div>
        </div>
      )}
    </div>
  );
}

export default function NavMenu() {
  return (
    <nav className="hidden items-center gap-6 lg:flex">
      <SimpleDropdown label="About" items={ABOUT_ITEMS} />
      <ServicesMegaMenu />
      <Link href="/work" className={`nav-link ${itemClass} text-charcoal/70 transition-colors hover:text-jade`}>
        Work
      </Link>
      <Link href="/pricing" className={`nav-link ${itemClass} text-charcoal/70 transition-colors hover:text-jade`}>
        Pricing
      </Link>
      <SimpleDropdown label="Resources" items={RESOURCES_ITEMS} />
    </nav>
  );
}
