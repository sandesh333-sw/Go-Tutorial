# Deploying GoQuest on a VPS

GoQuest is a fully static/client-side Next.js app — no database, no secrets, no
env vars. There are two supported ways to run it on a VPS:

- **Path A — Native Node + PM2 + nginx** (simplest, recommended for beginners)
- **Path B — Docker + nginx**

Both put **nginx** in front as the public entrypoint (HTTPS), with the Next.js
app listening only on `127.0.0.1:3000`.

Assumes **Ubuntu 22.04/24.04** (Debian is nearly identical). Run as a sudo user,
**not root**.

---

## 0. Prep the server (do this once, for either path)

```bash
# Update the system
sudo apt update && sudo apt upgrade -y

# Create a non-root deploy user if you only have root (skip if you already have one)
adduser deploy && usermod -aG sudo deploy
# then log back in as: ssh deploy@YOUR_SERVER_IP

# --- Firewall: allow only SSH + web ---
sudo apt install -y ufw
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'   # opens 80 + 443
sudo ufw enable
sudo ufw status
```

---

## Path A — Native Node + PM2 + nginx

### A1. Install Node 22 (LTS)

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
node -v && npm -v
```

### A2. Get the code & build

```bash
sudo apt install -y git
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git goquest
cd goquest
npm ci
npm run build
```

### A3. Run it with PM2

```bash
sudo npm install -g pm2

pm2 start ecosystem.config.js        # starts app on 127.0.0.1:3000
pm2 save                             # remember the process list
pm2 startup                         # prints a command — run the line it outputs
pm2 status                          # should show "goquest" online
```

Test locally on the box:

```bash
curl -I http://127.0.0.1:3000        # expect HTTP/1.1 200 OK
```

### A4. nginx reverse proxy

```bash
sudo apt install -y nginx

# Copy the provided config and set your domain
sudo cp deploy/nginx.conf /etc/nginx/sites-available/goquest
sudo sed -i 's/YOUR_DOMAIN/example.com/g' /etc/nginx/sites-available/goquest

sudo ln -s /etc/nginx/sites-available/goquest /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default

sudo nginx -t          # test config
sudo systemctl reload nginx
```

Now `http://YOUR_DOMAIN` (or `http://YOUR_SERVER_IP`) should load GoQuest.

→ Continue to **section "HTTPS"** below.

---

## Path B — Docker + nginx

### B1. Install Docker

```bash
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER && newgrp docker   # use docker without sudo
```

### B2. Build & run

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git goquest
cd goquest
docker compose up -d --build
docker compose ps          # goquest should be "running"
curl -I http://127.0.0.1:3000   # expect 200
```

The container binds to `127.0.0.1:3000` only (see `docker-compose.yml`).

### B3. nginx reverse proxy

Same as **A4** above (install nginx, copy `deploy/nginx.conf`, set domain, reload).

---

## HTTPS (free, automatic, both paths) — needs a domain

Point your domain's **A record** to the server's IP first, then:

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d example.com -d www.example.com
```

Certbot edits the nginx config to add TLS and sets up auto-renewal. Verify:

```bash
sudo certbot renew --dry-run
```

Your site is now live on `https://example.com`. 🎉

> No domain yet? You can run on `http://YOUR_SERVER_IP` for testing, but use a
> domain + HTTPS before sharing it publicly.

---

## Updating to a new version

**Path A:**
```bash
cd goquest && git pull
npm ci && npm run build
pm2 reload goquest
```

**Path B:**
```bash
cd goquest && git pull
docker compose up -d --build
```

---

## Security checklist ✅

The app has no backend/secrets, so most risk is at the server level:

- [x] **Firewall (ufw)** — only 22/80/443 open
- [x] **Non-root** — app runs as an unprivileged user (PM2 user / `nextjs` in Docker)
- [x] **App not exposed directly** — binds to `127.0.0.1`; nginx is the only public port
- [x] **HTTPS** via certbot, auto-renewing
- [x] **Security headers** + `poweredByHeader: false` (no `X-Powered-By` leak)
- [x] **Patched Next.js** (15.5.x — fixes CVE-2025-66478)
- [ ] **SSH keys, disable password login**: edit `/etc/ssh/sshd_config` →
      `PasswordAuthentication no`, then `sudo systemctl restart ssh`
- [ ] **Automatic security updates**: `sudo apt install -y unattended-upgrades`
- [ ] **(Optional) fail2ban**: `sudo apt install -y fail2ban`
- [ ] **Keep deps fresh**: run `npm audit` periodically and rebuild

### Quick health checks

```bash
pm2 logs goquest          # Path A logs
docker compose logs -f    # Path B logs
sudo systemctl status nginx
sudo ufw status verbose
```
