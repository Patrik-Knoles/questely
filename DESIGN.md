# Design System — Questely

Status: Approved via `/design-consultation` on 2026-07-29. Source of truth for all visual/UI decisions on the site rebuild.

## Product Context
- **What this is:** A marketing/lead-gen website for a technology and business solutions company offering custom software development, VA/operations support, and brand identity — three services, one studio.
- **Who it's for:** Two distinct buyers: Local Nigerian SMB owners (₦) buying Identity+Build packages, and International clients ($) buying VA/Operations retainer work.
- **Space/industry:** Lagos-based dev/design/ops agency category.
- **Project type:** Marketing site with a dynamic backend (case studies, testimonials).
- **The memorable thing:** *That Questely can do the job.* Every design decision below should reinforce demonstrated competence over asserted competence — show the work, don't just claim it.

## Aesthetic Direction
- **Direction:** Industrial/Utilitarian — function-first, data-dense, engineering-flavored, quiet confidence over spectacle.
- **Decoration level:** Intentional — 1px jade rule dividers with mono section-index labels (e.g. `02 / SERVICES`), real artifacts (spec panels, case-study meta rows, project timelines) standing in for decoration. No gradients, no blobs, no stock photography.
- **Mood:** "A dark, well-lit workshop at night — a master craftsperson still at the bench after everyone's gone home. Precision under low light, not spectacle."
- **Reference sites:** foverotechnologies.com (corporate-clean, testimonial carousel, stat counters), scriptflowstudio.dev (dark-minimalist, FAQ accordion), harnixtech.com.ng (floating graphics, 4-step process). All three read as competent-but-generic — Questely's system deliberately departs from their two most templated patterns (see Risks below).

## Typography

**Revised 2026-08-12:** JetBrains Mono retired as a designed element (was: nav
labels, section-index numbers, pricing, spec panels). Every UI role that used
it moved to the body/display fonts below. This was a deliberate departure
from the original Industrial/Utilitarian "technical accent" — no longer part
of the system.

- **Hero headline:** Plus Jakarta Sans, weight 800 — deep forest (`#04342C`). H1s only.
- **Section headline:** Plus Jakarta Sans, weight 700 — forest black (`#06231D`). H2/H3.
- **Body:** Inter, weight 400 — warm charcoal (`#2F2C25`). Service descriptions, case narrative, testimonial quotes, everything a human reads to decide.
- **Secondary text:** Inter, weight 400 — muted taupe (`#5F5B52`). Supporting copy under headings, helper text, captions.
- **Loading:** Google Fonts (Plus Jakarta Sans, Inter) via `next/font` in the Next.js build.
- **Scale:** H1 44–56px / H2 30–34px / H3 20–22px / body 16px / small 13–14px. Line-height 1.0–1.1 for display, 1.6 for body.

## Color
- **Approach:** Restrained — one accent (jade), everything else neutral. Already fixed by the official Brand Guidelines; no departure.
- **Primary/Accent:** `#128561` (jade) — buttons, links, CTAs, rule dividers. Stays rare and meaningful.
- **Headline/Brand lead:** `#04342C` (deep forest) — on white/stone backgrounds.
- **Dark surfaces:** `#06231D` (forest black, footers/dark sections), `#101216` (onyx, code/spec panels).
- **Body text:** `#2F2C25` (warm charcoal) on light surfaces.
- **Neutrals:** `#F1EFE8` (stone, section backgrounds), `#FFFFFF` (primary canvas).
- **Dark-surface text/tints:** `#DAF9F2` (mint mist, on forest black), `#D6EEF8` (frost mist, on onyx).
- **Semantic colors:** not needed for v1 (no forms, no error/success/warning states beyond standard browser validation on the admin panel, which uses Django admin's own conventions).
- **Dark mode:** not a v1 requirement (marketing site, not an app) — the preview page includes a toggle for internal review only.

## Spacing
- **Base unit:** 8px.
- **Density:** Comfortable — data-dense enough to feel substantive, not cramped; this is a conversion page, it needs room to breathe.
- **Scale:** 2xs(4) xs(8) sm(12) md(16) lg(24) xl(32) 2xl(48) 3xl(72) 4xl(96).

## Layout
- **Approach:** Hybrid — grid-disciplined base (scannable, conversion-focused) with asymmetric two-column moments in the hero and case-study sections (content pinned one side, a real artifact — spec panel, timeline, case data — on the other, never stock art).
- **Grid:** 12-column, max content width 1120px, 24–28px gutter.
- **Border radius:** sm 4px (buttons, tags), md 8px (cards), lg 12px (panels). No uniform bubble radius across every element — radius signals hierarchy, not decoration.

## Motion
- **Approach:** Intentional, not expressive — subtle entrance fades on scroll, no scroll-driven choreography. "Can do the job" doesn't announce itself with animation flourish.
- **Easing:** enter `ease-out`, exit `ease-in`, move `ease-in-out`.
- **Duration:** micro 80ms, short 200ms, medium 320ms, long 500ms.
- **Where motion is allowed:** fade/slide-up on scroll-into-view for section content, the manual case-ledger page-turn transition, the WhatsApp widget's hover/tap state. Nothing else animates by default.

## Local vs. International Differentiation
Same design system, different opening argument:
- **Local (₦):** proof-first — 3 existing case studies above the fold, WhatsApp as primary CTA, copy warmer/more direct.
- **International ($):** capability-first — process/SLA detail leads, mailto framed as "book a call," more technical specifics (stack, timezone overlap) in the copy itself.

## Deliberate Risks (where Questely gets its own face)
1. **No auto-rotating testimonial carousel** (all 3 reference competitors have one — nobody trusts auto-rotating quotes). Replaced with a static, manually-paged **case ledger**: one full case study in view, a labeled stat block (client / stack / timeline), quote, manual prev/next.
2. **No icon-row "4-step process" graphic** (all 3 competitors have one — reads as templated). Replaced with a real annotated project-timeline artifact.

## Safe Choices (category baseline, kept deliberately)
- WhatsApp click-to-chat widget (expected by Nigerian clients, all 3 competitors have one).
- Real case studies with named proof (table stakes for this category).
- Local/International split reflected directly in the nav (matches the existing rate-card structure).

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-07-29 | Initial design system created via `/design-consultation` | Grounded in official Brand Guidelines (fixed palette/type), the GTM doc's two-market structure, an independent second-opinion subagent proposal, and screenshot research of 3 competitor sites (Fovero, Scriptflow, Harnix Tech). HTML preview generated (AI mockup path unavailable — no OpenAI key configured in this environment). |