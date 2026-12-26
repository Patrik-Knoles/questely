import {
  CalendarDays,
  FolderOpen,
  Headset,
  Inbox,
  Mail,
  Megaphone,
  MessageSquareText,
  Star,
} from "lucide-react";
import CommunityOrbit, { type OrbitItem, type OrbitStat, type OrbitTag } from "@/components/ui/builders-community-hero";

// Memojis (alohe/memojis, MIT) saved locally under /public/memoji.
const memoji = (n: number) => `/memoji/memo_${n}.png`;

function ThreadAvatar() {
  return (
    <span className="flex h-[22px] w-[22px] items-center justify-center overflow-hidden rounded-full bg-[#dfe6f5]">
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny local decorative PNG */}
      <img src={memoji(33)} alt="" draggable={false} className="h-full w-full translate-y-[8%] scale-[1.1] object-cover object-top" />
    </span>
  );
}

const items: OrbitItem[] = [
  // Outer ring, left to right.
  { kind: "status", ring: "outer", angle: 132, label: "Inbox cleared" },
  { kind: "card", ring: "outer", angle: 112.6, icon: <CalendarDays strokeWidth={2} />, badge: 12 },
  { kind: "pill", ring: "outer", angle: 90, icon: <ThreadAvatar />, label: "8 new requests" },
  { kind: "pill", ring: "outer", angle: 67.6, icon: <Star strokeWidth={2} />, label: "Priority" },
  { kind: "avatar", ring: "outer", angle: 50.9, src: memoji(9), alt: "Team member", color: "#c4bceb" },
  { kind: "pill", ring: "outer", angle: 35.2, icon: <MessageSquareText size={13} strokeWidth={2} />, label: "36" },
  // Inner ring, left to right.
  { kind: "avatar", ring: "inner", angle: 137.2, src: memoji(19), alt: "Team member", color: "#ffdcb6" },
  { kind: "pill", ring: "inner", angle: 116.6, icon: <Mail strokeWidth={2} />, label: "18" },
  { kind: "avatar", ring: "inner", angle: 90, src: memoji(35), alt: "Team member", color: "#c0cef3", size: 48 },
  { kind: "card", ring: "inner", angle: 63.3, icon: <FolderOpen strokeWidth={2} /> },
  { kind: "check", ring: "inner", angle: 41.8 },
];

// Service commitments rather than vanity numbers.
const stats: OrbitStat[] = [
  { value: "Same-day", label: "Replies" },
  { value: "Weekly", label: "Reports" },
  { value: "1", label: "Point of contact" },
];

const tags: OrbitTag[] = [
  { icon: <Inbox strokeWidth={2} />, label: "Email & inbox", href: "/about#contact" },
  { icon: <CalendarDays strokeWidth={2} />, label: "Calendar", href: "/about#contact" },
  { icon: <Headset strokeWidth={2} />, label: "Customer support", href: "/about#contact" },
  { icon: <Megaphone strokeWidth={2} />, label: "Email Campaigns", href: "/about#contact" },
];

/** Business Operations — Virtual Assistance & Admin Support section. */
export default function VirtualAssistanceOrbit() {
  return (
    <section id="virtual-assistance" className="scroll-mt-24 bg-white py-[clamp(2.5rem,8vw,4rem)]">
      <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
        <p className="mb-[clamp(1.5rem,5vw,2.5rem)] text-center text-[clamp(0.75rem,4.6vw,1.5rem)] font-bold whitespace-nowrap tracking-wide text-jade">
          Virtual Assistance &amp; Admin Support
        </p>
        <CommunityOrbit
          items={items}
          stats={stats}
          headline={
            <>
              Your back office, run <em className="text-jade not-italic">remotely</em>
              <br className="hidden sm:block" /> while you run the business
            </>
          }
          tags={tags}
        />
      </div>
    </section>
  );
}
