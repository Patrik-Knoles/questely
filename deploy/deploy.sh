#!/usr/bin/env bash
# Pull latest code, rebuild, restart. Root runs a root-owned copy (never this repo file, which the
# questely user can rewrite): install -o root -g root -m 0755 deploy/deploy.sh /usr/local/sbin/questely-deploy
# Re-install the copy only after reviewing changes to this file.
set -euo pipefail
APP=/home/questely/htdocs/questely.com
as_site() { sudo -u questely -H bash -c "source ~/.nvm/nvm.sh 2>/dev/null; cd $APP && $1"; }

as_site "git pull --ff-only"
as_site "cd backend && { [ -d venv ] || python3 -m venv venv; } && venv/bin/pip install -q -r requirements.txt \
  && venv/bin/python manage.py migrate --noinput && venv/bin/python manage.py collectstatic --noinput"
as_site "cd frontend && npm ci && npm run build"

systemctl restart questely-api questely-web
sleep 3
curl -fsS http://127.0.0.1:8010/api/health/ >/dev/null && echo "API ok"
curl -fsS -o /dev/null http://127.0.0.1:3010/ && echo "Web ok"
