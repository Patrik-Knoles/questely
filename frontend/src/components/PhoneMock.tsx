/* eslint-disable @next/next/no-img-element -- device frame, as on the software page */
import type { ReactNode } from "react";
import { House, MessageSquare, PenTool, User } from "lucide-react";
import "./PhoneMock.css";

// Concept marks for a fictional client (Lumina Retail): simple geometric
// logos, deliberately not the Questely mark.
const MARKS: Record<string, ReactNode> = {
  a: (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="16" fill="#128561" />
      <path d="M20 9a11 11 0 0 1 0 22a7 7 0 0 1 0-14a4 4 0 0 0 0-8z" fill="#fff" />
    </svg>
  ),
  b: (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <rect x="4" y="4" width="32" height="32" rx="9" fill="#04342C" />
      <path d="M14 11v18h13" fill="none" stroke="#DAF9F2" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="27" cy="13" r="3" fill="#F2C14E" />
    </svg>
  ),
  c: (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 4l15 8.5v15L20 36 5 27.5v-15z" fill="#F1EFE8" stroke="#2F2C25" strokeWidth="2" />
      <path d="M13 24l7-11 7 11z" fill="#2F2C25" />
    </svg>
  ),
};

const CARDS = [
  { mark: "a", title: "Sun mark", meta: "Selected", pct: 100, on: true },
  { mark: "b", title: "Monogram", meta: "Round 2 of 3", pct: 66 },
  { mark: "c", title: "Facet", meta: "Shortlisted", pct: 40 },
];

/** The software page's iPhone mock (frame + app screen) as a standalone
 * piece that scales to its parent's width, here showing a logo-design
 * review: three concept marks with their status. */
export default function PhoneMock({ className }: { className?: string }) {
  return (
    <div className={`pm ${className ?? ""}`}>
      <div className="scr">
        <div className="pui">
          <div className="stat">
            <span>9:41</span>
            <u />
          </div>
          <div className="pad">
            <small>Lumina Retail</small>
            <h4>Logo concepts</h4>
            {CARDS.map((c) => (
              <div key={c.title} className={c.on ? "card on" : "card"}>
                <div className="row">
                  <span className="mk">{MARKS[c.mark]}</span>
                  <span className="txt">
                    <b>{c.title}</b>
                    <span>{c.meta}</span>
                  </span>
                </div>
                <div className="bar">
                  <i style={{ width: `${c.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="tabs">
            <span>
              <House strokeWidth={2} />
            </span>
            <span className="on">
              <PenTool strokeWidth={2} />
            </span>
            <span>
              <MessageSquare strokeWidth={2} />
            </span>
            <span>
              <User strokeWidth={2} />
            </span>
          </div>
        </div>
      </div>
      <img className="frame" src="/work-mobile/devices/iphone-frame.png" alt="Logo concepts on iPhone" />
    </div>
  );
}
