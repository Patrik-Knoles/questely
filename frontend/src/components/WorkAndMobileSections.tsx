import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRightIcon } from "@/components/animate-ui/icons/arrow-right";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";
import MaintenanceOrbit from "@/components/MaintenanceOrbit";
import "./WorkAndMobileSections.css";

// Visuals are the verbatim markup from the client-supplied
// work-and-mobile-sections.html (assets in /public/work-mobile). Drop real
// screenshots into /public/work-mobile/screens/{ipad,macbook,duo,iphone}.png
// to replace the device mocks. Wrapped in `.wms` so the reference CSS stays
// scoped away from the Tailwind text columns.
const MARQUEE = "<div class=\"viewport\">\n      <div class=\"stage\">\n        <div class=\"plane\">\n        <div class=\"col down\">\n          <span class=\"vline\"></span>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile01.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile02.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile03.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile04.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile05.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile06.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile07.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile08.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n        </div>\n        <div class=\"col up\">\n          <span class=\"vline\"></span>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile09.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile10.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile11.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile12.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile13.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile14.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile15.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile16.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n        </div>\n        <div class=\"col down\">\n          <span class=\"vline\"></span>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile17.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile18.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile19.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile20.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile21.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile22.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile23.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile24.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n        </div>\n        <div class=\"col up\">\n          <span class=\"vline\"></span>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile25.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile26.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile27.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile28.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile29.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile30.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile31.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n          <div class=\"cell\"><span class=\"hline\"></span><img src=\"/work-mobile/tiles/tile32.svg\" alt=\"Questely work sample\" width=\"970\" height=\"700\"></div>\n        </div>\n        </div>\n      </div>\n      <div class=\"blur-edge\" aria-hidden=\"true\"></div>\n    </div>";

const RIG = "<div class=\"rig\">\n    <div class=\"dev ipad\">\n      <div class=\"scr\">\n          \n          <img class=\"shot\" src=\"/work-mobile/screens/ipad.png\" alt=\"Questely on iPad\"\n               onerror=\"this.remove()\">\n          <div class=\"ui\">\n            <aside class=\"sb\">\n              <div class=\"b\"><i></i><span>Lumina Retail</span></div>\n              <a class=\"on\"><i></i>Projects<em>4</em></a>\n              <a><i></i>Tasks<em>18</em></a>\n              <a><i></i>Invoices<em>3</em></a>\n              <a><i></i>Files<em>62</em></a>\n              <a><i></i>Team<em>7</em></a>\n              <a><i></i>Reports<em></em></a>\n            </aside>\n            <div class=\"main\">\n              <h4>Projects</h4>\n              <div class=\"card on\"><b>Lumina mobile app</b><span>Milestone 3 of 5 \u00b7 in review</span><div class=\"bar\"><i style=\"width:62%\"></i></div></div>\n              <div class=\"card\"><b>Store website refresh</b><span>Delivered \u00b7 12 September</span><div class=\"bar\"><i style=\"width:100%\"></i></div></div>\n              <div class=\"card\"><b>Invoice automation</b><span>Sprint \u00b7 week 2 of 4</span><div class=\"bar\"><i style=\"width:48%\"></i></div></div>\n              <div class=\"card\"><b>Care Plan</b><span>Priority \u00b7 renews 12 Oct</span><div class=\"bar\"><i style=\"width:84%\"></i></div></div>\n            </div>\n          </div>\n        </div>\n      <img class=\"frame\" src=\"/work-mobile/devices/ipad-frame.png\" alt=\"Questely client portal on iPad\">\n    </div>\n\n    <div class=\"dev mbp\">\n      <div class=\"scr\">\n          \n          <img class=\"shot\" src=\"/work-mobile/screens/macbook.png\" alt=\"Questely on MacBook Pro\"\n               onerror=\"this.remove()\">\n          <div class=\"ui\">\n            <aside class=\"sb\">\n              <div class=\"b\"><i></i><span>Lumina Retail</span></div>\n              <a class=\"on\"><i></i>Projects<em>4</em></a>\n              <a><i></i>Tasks<em>18</em></a>\n              <a><i></i>Invoices<em>3</em></a>\n              <a><i></i>Files<em>62</em></a>\n              <a><i></i>Team<em>7</em></a>\n              <a><i></i>Reports<em></em></a>\n            </aside>\n            <div class=\"main\">\n              <h4>Projects</h4>\n              <div class=\"card on\"><b>Lumina mobile app</b><span>Milestone 3 of 5 \u00b7 in review</span><div class=\"bar\"><i style=\"width:62%\"></i></div></div>\n              <div class=\"card\"><b>Store website refresh</b><span>Delivered \u00b7 12 September</span><div class=\"bar\"><i style=\"width:100%\"></i></div></div>\n              <div class=\"card\"><b>Invoice automation</b><span>Sprint \u00b7 week 2 of 4</span><div class=\"bar\"><i style=\"width:48%\"></i></div></div>\n              <div class=\"card\"><b>Care Plan</b><span>Priority \u00b7 renews 12 Oct</span><div class=\"bar\"><i style=\"width:84%\"></i></div></div>\n            </div>\n          </div>\n        </div>\n      <img class=\"frame\" src=\"/work-mobile/devices/macbook-frame.png\" alt=\"Questely client portal on MacBook Pro\">\n    </div>\n\n    <div class=\"dev duo\">\n      <div class=\"scr\">\n          \n          <img class=\"shot\" src=\"/work-mobile/screens/duo.png\" alt=\"Questely on a folding iPhone\"\n               onerror=\"this.remove()\">\n          <div class=\"pui\">\n            <div class=\"stat\"><span>9:41</span><u></u></div>\n            <div class=\"pad\"><small>Lumina Retail</small><h4>Projects</h4><div class=\"card\"><b>Lumina mobile app</b><span>Milestone 3 of 5 \u00b7 in review</span><div class=\"bar\"><i style=\"width:62%\"></i></div></div><div class=\"card on\"><b>Store website refresh</b><span>Delivered \u00b7 12 September</span><div class=\"bar\"><i style=\"width:100%\"></i></div></div><div class=\"card\"><b>Invoice automation</b><span>Sprint \u00b7 week 2 of 4</span><div class=\"bar\"><i style=\"width:48%\"></i></div></div><div class=\"card\"><b>Care Plan</b><span>Priority \u00b7 renews 12 Oct</span><div class=\"bar\"><i style=\"width:84%\"></i></div></div></div>\n            <div class=\"tabs\"><span class=\"on\"></span><span class=\"\"></span><span class=\"\"></span><span class=\"\"></span></div>\n          </div>\n        </div>\n      <img class=\"frame\" src=\"/work-mobile/devices/duo-frame.png\" alt=\"Questely client portal on a folding iPhone\">\n    </div>\n\n    <div class=\"dev iph\">\n      <div class=\"scr\">\n          \n          <img class=\"shot\" src=\"/work-mobile/screens/iphone.png\" alt=\"Questely on iPhone\"\n               onerror=\"this.remove()\">\n          <div class=\"pui\">\n            <div class=\"stat\"><span>9:41</span><u></u></div>\n            <div class=\"pad\"><small>Lumina Retail</small><h4>Projects</h4><div class=\"card on\"><b>Lumina mobile app</b><span>Milestone 3 of 5 \u00b7 in review</span><div class=\"bar\"><i style=\"width:62%\"></i></div></div><div class=\"card\"><b>Store website refresh</b><span>Delivered \u00b7 12 September</span><div class=\"bar\"><i style=\"width:100%\"></i></div></div><div class=\"card\"><b>Invoice automation</b><span>Sprint \u00b7 week 2 of 4</span><div class=\"bar\"><i style=\"width:48%\"></i></div></div><div class=\"card\"><b>Care Plan</b><span>Priority \u00b7 renews 12 Oct</span><div class=\"bar\"><i style=\"width:84%\"></i></div></div></div>\n            <div class=\"tabs\"><span class=\"on\"></span><span class=\"\"></span><span class=\"\"></span><span class=\"\"></span></div>\n          </div>\n        </div>\n      <img class=\"frame\" src=\"/work-mobile/devices/iphone-frame.png\" alt=\"Questely client portal on iPhone\">\n    </div>\n  </div>";


/** Web / Mobile / Maintenance — the three Software Development submenu
 * items, as alternating visual/text rows (same pattern as the About page).
 * Stacked below lg, text always comes first. */
export default function WorkAndMobileSections() {
  return (
    <>
      <Split
        id="web"
        imageLeft
        label="Web Application Development"
        title={<>Built, branded and <em className="text-jade not-italic">kept</em> running.</>}
        body="Storefronts, dashboards, booking systems and the back office behind them. A look at what comes out of the studio."
        link={{ href: "/work", label: "See the work" }}
        visual={<div className="wms" dangerouslySetInnerHTML={{ __html: MARQUEE }} />}
      />
      <Split
        id="mobile"
        label="Mobile Application Development"
        title={<>One codebase. <em className="text-jade not-italic">Both</em> stores.</>}
        body="One product, every screen your customers reach for. Built once for iOS and Android, so the laptop, the tablet and the phone never drift apart."
        wideVisual
        // suppressHydrationWarning: missing screenshots remove themselves
        // (onerror) before hydration, so the live markup differs by design.
        visual={<div className="wms" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: RIG }} />}
      />
      <Split
        id="support"
        imageLeft
        label="Software Maintenance & Support"
        title={<>Launch is day one, <em className="text-jade not-italic">not</em> the handover.</>}
        body="Every project includes 30 days of post-launch support. After that, a Care Plan keeps updates, monitoring and small changes moving without renegotiating scope each time."
        link={{ href: "/pricing", label: "See Care Plan pricing" }}
        visual={<MaintenanceOrbit />}
      />
    </>
  );
}

function Split({
  id,
  label,
  title,
  body,
  link,
  visual,
  imageLeft = false,
  wideVisual = false,
}: {
  id: string;
  label: string;
  title: ReactNode;
  body: string;
  link?: { href: string; label: string };
  visual: ReactNode;
  imageLeft?: boolean;
  /** Give the visual 3/5 of the row instead of half (device rig). */
  wideVisual?: boolean;
}) {
  return (
    <section id={id} className="scroll-mt-24 bg-white py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
        <div
          className={
            wideVisual
              ? "grid items-center gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-10"
              : "grid items-center gap-8 lg:grid-cols-2 lg:gap-10"
          }
        >
          <div className={imageLeft ? "min-w-0 lg:order-2" : "min-w-0"}>
            <span className="text-sm font-bold tracking-wide text-jade">{label}</span>
            <h2 className="mt-4 text-[clamp(1.5rem,6.5vw,2.25rem)] leading-[1.1] text-forest-black">{title}</h2>
            <p className="mt-5 max-w-md text-[clamp(0.9375rem,3vw,1.125rem)] text-charcoal/70">{body}</p>
            {link && (
              <AnimateIcon animateOnHover>
                <Link
                  href={link.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-jade hover:opacity-80"
                >
                  {link.label} <ArrowRightIcon size={14} />
                </Link>
              </AnimateIcon>
            )}
          </div>
          <div className={imageLeft ? "min-w-0 lg:order-1" : "min-w-0"}>{visual}</div>
        </div>
      </div>
    </section>
  );
}
