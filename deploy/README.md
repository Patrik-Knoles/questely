# Deploying Questely on the CloudPanel VPS

Runs beside tabtocool.com without touching it. Questely has its own site user (`questely`), its own folder, its own ports (Next 3010, Django 8010, both private to the server), its own database and its own SSL certificate.

## One-time setup

**1. DNS (Hostinger DNS for questely.com).** Point `A @` and `A www` to the VPS IP. Leave the MX and Resend records alone.

**2. CloudPanel (https://VPS-IP:8443): Add Site, Create a Node.js Site.**
- Domain `questely.com`, Node.js `22 LTS`, App Port `3010`, Site User `questely`.
- Open the site, go to **SSL/TLS**, choose **New Let's Encrypt Certificate**, and include `www.questely.com`.
- Go to **Vhost**, paste [nginx-locations.conf](nginx-locations.conf) above `location / {`, and save.
- Go to **Databases**, add database `questely` with user `questely`, and save the password.

**3. SSH as root, then get the code into the site folder:**
```bash
apt install -y python3-venv git
cd /home/questely/htdocs/questely.com
sudo -u questely git init
sudo -u questely git remote add origin https://github.com/Patrik-Knoles/questely.git
sudo -u questely git fetch origin master
sudo -u questely git checkout -f -B master origin/master
```
(If the repo is private, use a GitHub personal access token as the password, or add a deploy key.)

**4. Env files** (owned by `questely`, never committed):
```bash
sudo -u questely cp backend/.env.example backend/.env
sudo -u questely cp deploy/frontend.env.production.example frontend/.env.production.local
nano backend/.env
```
Set these in `backend/.env`:
```
DJANGO_DEBUG=False
DJANGO_SECRET_KEY=<run: python3 -c "import secrets;print(secrets.token_urlsafe(50))">
DJANGO_ALLOWED_HOSTS=questely.com,www.questely.com,127.0.0.1
DB_ENGINE=mysql
DB_NAME=questely
DB_USER=questely
DB_PASSWORD=<from step 2>
DB_HOST=127.0.0.1
```
Then copy the Google and `EMAIL_HOST_PASSWORD` values from your local `backend/.env`.

**5. Build, then start the services:**
```bash
install -o root -g root -m 0755 deploy/deploy.sh /usr/local/sbin/questely-deploy   # root-owned copy; never run the repo file as root
questely-deploy || true                  # first run: services don't exist yet, build still happens
cp deploy/questely-*.service /etc/systemd/system/
systemctl daemon-reload && systemctl enable --now questely-api questely-web
sudo -u questely backend/venv/bin/python backend/manage.py createsuperuser
```
Re-add the case studies in `https://questely.com/admin/`, or copy them over from the local SQLite with `dumpdata`/`loaddata`.

## Every update

Push to GitHub, then on the server as root: `questely-deploy`

If `deploy/deploy.sh` itself changed, read the diff first, then re-run the `install` line from step 5.

## Troubleshooting

- `journalctl -u questely-web -n 50` shows Next errors. `journalctl -u questely-api -n 50` shows Django errors.
- A 502 on questely.com means a service is down: `systemctl status questely-web questely-api`.
