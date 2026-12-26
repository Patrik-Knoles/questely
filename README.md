# Questely — Site Rebuild

Two-market marketing site (Local ₦ / International $) with a Django API backend and
Next.js frontend. See [ARCHITECTURE.md](ARCHITECTURE.md) for the full stack rationale
and [DESIGN.md](DESIGN.md) for the design system — read DESIGN.md before making any
visual/UI change.

## Structure

```
backend/    Django + Django REST Framework API (case studies, testimonials, admin)
frontend/   Next.js + TypeScript site (market picker, Local, International pages)
BRANDING/   Official brand guidelines, logo assets, rate card
```

Structured as separate Django apps (`core`, `case_studies`, `testimonials`) inside one
deployable — see ARCHITECTURE.md's "modular structure" note for why this isn't literal
microservices.

## Running locally

**Backend** (Django, port 8000):

```
cd backend
python -m venv venv
./venv/Scripts/python.exe -m pip install -r requirements.txt   # Windows
# source venv/bin/activate && pip install -r requirements.txt  # macOS/Linux

cp .env.example .env
./venv/Scripts/python.exe manage.py migrate
./venv/Scripts/python.exe manage.py seed_demo_data   # loads the 4 real case studies
./venv/Scripts/python.exe manage.py createsuperuser   # for /admin access
./venv/Scripts/python.exe manage.py runserver 8000
```

API: http://127.0.0.1:8000/api/case-studies/, http://127.0.0.1:8000/api/testimonials/
Admin: http://127.0.0.1:8000/admin/

**Frontend** (Next.js, port 3000):

```
cd frontend
npm install
npm run dev
```

Site: http://localhost:3000 — requires the backend running on port 8000 (frontend
falls back to empty content gracefully if the API is unreachable, it won't crash).

`/` geo-redirects to `/local` or `/international` based on visitor IP (see
ARCHITECTURE.md's "Geo-routed pricing") — `npm run dev`'s Turbopack dev server has a
reproducible upstream bug unrelated to this redirect (see next paragraph), so test the
redirect against a production build instead:

```
npm run build && npm run start
curl -sD - -o /dev/null http://localhost:3000/                                  # -> /international (no IP signal)
curl -sD - -o /dev/null -H "X-Forwarded-For: 105.112.6.1" http://localhost:3000/  # -> /local (Lagos test IP)
curl -sD - -o /dev/null -H "X-Forwarded-For: 8.8.8.8" http://localhost:3000/      # -> /international (US test IP)
```

**Known issue, not this project's bug:** an earlier version of this redirect used
`proxy.ts` (Next.js 16's renamed `middleware.ts`), following the documented
convention exactly. In this exact Next.js 16.2.12 build, that produced an empty
`middleware-manifest.json` under both Turbopack and webpack — reproduced with a
minimal proxy file with zero custom imports. Worth re-testing on future Next.js
upgrades; current implementation avoids it entirely via a Server Component redirect
in `app/page.tsx` (fully supported, not a hack).

## Before this goes live

See ARCHITECTURE.md's "Open items" and DESIGN.md's open items — the short version:

1. Set a real `NEXT_PUBLIC_WHATSAPP_NUMBER` in `frontend/.env.local` (placeholder ships
   intentionally broken so it can't go live by accident).
2. Collect real client testimonials via `/admin` — the testimonials sections render
   "in progress" until real quotes exist. Do not fabricate quotes.
3. Set `DB_ENGINE=mysql` + credentials in `backend/.env` for the Hostinger VPS deploy
   (local dev defaults to SQLite for zero-setup).
4. Confirm the Hostinger VPS tier and deployment topology from ARCHITECTURE.md
   (Nginx → Next.js/PM2 on `/`, → Gunicorn/Django on `/api/` and `/admin/`).
