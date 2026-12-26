# Questely — Site Rebuild: Tech Stack & Architecture

Status: DRAFT — decisions D1-D6 confirmed interactively, D1 revised to a decoupled stack. Implementation details below are recommendations pending your sign-off.
Supersedes: SITE/ (deleted static HTML version — 3 hardcoded pages, no backend, mailto-only contact). Also supersedes the earlier Laravel+Blade+Filament draft of this doc (see history/git if needed) — replaced by the approved stack below.

## Decisions locked in

| # | Decision | Choice |
|---|----------|--------|
| D1 | Stack | **Next.js + TypeScript** (frontend) · **Django + Django REST Framework** (backend) · **MySQL** (database) — decoupled architecture |
| D2 | Hosting | Hostinger **VPS** — single server running both Next.js and Django (see Deployment topology below) |
| D3 | Contact form | mailto: (unchanged from old site) |
| D4 | Case studies/testimonials | Dynamic, database-backed (not hardcoded HTML, not static markdown) |
| D5 | Content management | Custom lightweight admin panel — **Django's built-in admin** now satisfies this natively, see below |
| D6 | v1 feature scope | WhatsApp chat widget + testimonials carousel. Deferred to v2: newsletter signup, interactive mini-tools (audit/assessment tools) |

## What changed from the Laravel draft

The stack was reconsidered and re-approved as: **Next.js/TypeScript frontend + Django/DRF backend + MySQL**, decoupled. This is a real architectural pivot, not a tweak:

- Previously rejected the fully-decoupled shape (separate frontend + API) as unnecessary complexity for a marketing site. That tradeoff is now explicitly accepted — you get real SPA-grade interactivity (React) and a Python backend, at the cost of two deployable apps instead of one.
- **D5 gets easier, not harder.** Django ships `django.contrib.admin` — a mature, auto-generated admin UI for any model, with zero extra package needed. It's arguably a stronger fit for "custom lightweight admin panel" than Filament was: it's stdlib to the framework, not a third-party addition.
- **D2 (Hostinger) needs a fresh look.** The reasoning that made Hostinger easy for D1's Laravel choice (native PHP/MySQL shared hosting) doesn't carry over — Next.js needs a Node runtime, Django needs a Python/WSGI or ASGI process (Gunicorn/Uvicorn) behind Nginx. Neither runs on a bare PHP shared-hosting plan. See Open Items — this needs a decision, not an assumption.

## High-level architecture

```
                         ┌─────────────────────────────┐
                         │        Visitor Browser        │
                         └───────────────┬───────────────┘
                                          │ HTTPS
                                          ▼
                         ┌─────────────────────────────┐
                         │   Next.js + TypeScript         │  ← public marketing pages
                         │   (/, /local, /international)  │     (SSR/SSG, SEO-friendly)
                         │   React components              │
                         │                                 │
                         │   WhatsApp chat widget (v1)      │  ← no backend needed
                         └───────────────┬───────────────┘
                                          │ HTTPS fetch (JSON)
                                          ▼
                         ┌─────────────────────────────┐
                         │  Django + DRF (API backend)     │
                         │                                 │
                         │  /api/case-studies/              │  ← DRF viewsets/serializers
                         │  /api/testimonials/              │
                         │                                 │
                         │  Django Admin (/admin)           │  ← D5: content mgmt,
                         │  (auth-protected, built-in)       │     zero extra package
                         └───────────────┬───────────────┘
                                          │ Django ORM
                                          ▼
                         ┌─────────────────────────────┐
                         │           MySQL                │
                         │  case_studies, testimonials,   │
                         │  django auth/admin tables        │
                         └─────────────────────────────┘

  External integrations (v1):
    WhatsApp click-to-chat (wa.me link/widget, frontend-only)
    mailto: (contact, frontend-only)

  Deferred to v2:
    Newsletter signup → email service API (Mailchimp/etc)
    Interactive mini-tools (audit/assessment) → own logic + likely own DB tables/endpoints
```

## Why this shape (decoupled, not monolithic)

With Next.js and Django as two different language ecosystems (Node vs Python), there is no "one app" option like Laravel's Blade-in-the-same-process gave you — the frontend and backend are necessarily two separate codebases and, in production, two separate running processes. That's the real cost of this stack choice: worth naming plainly since it wasn't true of the Laravel draft.

- **Next.js talks to Django only over HTTP (JSON).** No server-side template rendering shares process/state — Next.js's SSR fetches from `/api/*` at request time (or build time for SSG) exactly like a browser would.
- **Auth between them (only matters once anything beyond public GET endpoints exists):** DRF's session/token auth or JWT (e.g. `djangorestframework-simplejwt`) if the admin panel or any future authenticated feature needs to be reachable from the Next.js side. For v1, the only protected surface is Django's own `/admin`, which Next.js never touches — so this isn't an immediate build item, just a heads-up for when it becomes one (e.g. if a client portal gets added later).
- **CORS:** Django backend needs `django-cors-headers` configured to allow the Next.js origin to fetch from `/api/*`.

## Deployment topology (D2, resolved: single Hostinger VPS)

You chose everything-on-one-VPS over the split (Vercel + Hostinger) recommendation — one bill, one place to manage, no cross-provider CORS setup, at the cost of owning the ops yourself. Concretely, on one root-access VPS:

```
                    Nginx (reverse proxy, SSL via Let's Encrypt)
                    ├─  /            → proxy_pass → Next.js (PM2-managed, port 3000)
                    └─  /api/, /admin → proxy_pass → Gunicorn → Django (port 8000)

                    MySQL — running locally on the same VPS
```

- **Next.js**: built with `next build`, run in production via `next start` under **PM2** (process manager — auto-restart on crash/reboot, `pm2 startup` for boot persistence).
- **Django**: served via **Gunicorn** (WSGI) behind Nginx, not `manage.py runserver` (dev-only, not production-safe).
- **Nginx** is the single public entry point — terminates SSL, routes `/` to the Next.js process and `/api/`, `/admin` to Gunicorn. This also sidesteps the CORS question raised earlier: if Nginx serves both under the same origin/domain, `django-cors-headers` isn't even needed — Next.js's server-side fetches to `/api/*` are same-origin.
- **MySQL** runs locally on the VPS — no separate managed database needed at this scale.

This requires **root/SSH access** on the Hostinger plan (a VPS plan, not shared hosting) — confirm the specific Hostinger VPS tier before build starts (RAM/CPU needs to comfortably run Node + Python + MySQL concurrently; the smallest VPS tier may be tight).

**Required Nginx directive — real client IP forwarding.** The `/` route geo-detects the visitor's country from their IP (see "Geo-routed pricing" below) by reading `X-Forwarded-For`. Behind Nginx as a reverse proxy, that header must be explicitly set, or every request will appear to originate from Nginx's own local address and geo-detection will silently always fall back to International:

```nginx
location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Real-IP $remote_addr;
}
```

## Data model (v1)

```
CaseStudy (Django model)
  id, market (choices: local|international), title, tag, description,
  client_name (nullable), published_at, timestamps

Testimonial (Django model)
  id, market (choices: local|international), client_name, company (nullable),
  quote, published_at, timestamps

Django's built-in auth/admin tables
  just you, for /admin access — no custom user model needed for v1
```

No `Lead`/`Inquiry` model in v1 — D3 kept mailto, so there's no form submission to persist.

## API surface (v1)

```
GET  /api/case-studies/      → DRF ListAPIView/ViewSet, filterable by ?market=
GET  /api/testimonials/      → DRF ListAPIView/ViewSet, filterable by ?market=
GET  /admin/                  → Django admin (auth-protected, backend origin only)
```

## Frontend routes (v1, Next.js)

```
/                 → geo-redirect only, no picker UI (see below) — sends the
                     visitor straight to /local or /international
/local             → Local ₦ funnel page — fetches case studies + testimonials
                      filtered to market=local from the Django API
/international      → International $ funnel page — same, market=international
```

## Geo-routed pricing

One pricing structure per visitor, not a manual picker: `/` detects the visitor's
country from their IP (`geoip-lite`, offline country-level lookup, no external API
call/key) and redirects — Nigeria → `/local`, everywhere else (including
undetectable/dev IPs, the safer commercial default) → `/international`. `/local` and
`/international` stay directly linkable and are still switchable via the header nav —
geo-IP is never 100% accurate (VPNs, travelers, corporate proxies), so a wrong
detection has a one-click way out rather than a dead end.

**Implementation note:** this was originally built as `proxy.ts` (Next.js 16's
renamed `middleware.ts`), following the documented convention exactly. That produced
an empty `middleware-manifest.json` under both Turbopack and webpack in this Next.js
16.2.12 build — reproduced with a minimal proxy file with zero custom imports, so
it's an upstream bug in this exact version, not a config mistake. Implemented instead
as a Server Component redirect in `app/page.tsx` using the stable `headers()` +
`redirect()` APIs, which sidesteps it entirely. If a future Next.js upgrade fixes the
Proxy manifest bug, moving this back to `proxy.ts` is a reasonable cleanup but not
required — the current approach is fully supported, not a workaround-quality hack.

## v2 (explicitly deferred, not forgotten)

- Newsletter signup — needs an email-service API integration (Mailchimp/ConvertKit/etc) and, per the GTM doc, there's no content cadence to send yet — building the capture form before there's anything to send to is premature.
- Interactive mini-tools (website/workflow audit, tech recommendation) — each is its own small application with real logic; scoping it now would delay v1 launch for a feature that isn't core to either funnel converting.

## Open items before implementation starts

1. **Confirm the Hostinger VPS tier** has enough RAM/CPU to comfortably run Node (Next.js/PM2) + Python (Gunicorn/Django) + MySQL concurrently, and that you have root/SSH access. The smallest VPS tier may be undersized for three concurrent processes — worth checking before build starts, not after.
2. **Auth between Next.js and Django** — not needed for v1 (public GET-only API, admin stays Django-only, same-origin via Nginx so no CORS/token setup required). Decide now if a client portal or authenticated feature is on the near-term roadmap, since that changes whether to build JWT auth in now vs. later.
3. **WhatsApp number** for the click-to-chat widget — need the actual business WhatsApp number to wire the link.
4. **Testimonial content** — the testimonials carousel needs real quotes collected from the 3-4 existing clients before it can ship (a content task, not a build task — flagged already in D6).