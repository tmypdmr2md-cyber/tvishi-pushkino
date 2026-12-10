# Deployment

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm ci
npm run lint
npm run build
npm run start
```

Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin before building so canonical URLs, sitemap and JSON-LD contain the public domain.

## Docker Compose

```bash
cp .env.example .env
# Edit NEXT_PUBLIC_SITE_URL in .env
docker compose up -d --build
docker compose ps
```

The app listens on port 3000 and includes an HTTP healthcheck.

## Ubuntu VPS

1. Install Docker Engine and the Compose plugin from Docker's official Ubuntu repository.
2. Copy the project to `/opt/tvishi` and create `.env` with the production site URL.
3. Run `docker compose up -d --build` from the project directory.
4. Allow only SSH, HTTP and HTTPS through the firewall; keep port 3000 bound internally or restrict it at the firewall.
5. Configure Nginx using `deployment/nginx.conf.example` as a starting point.

## Nginx and HTTPS

Replace `example.com` in the sample config, enable the site, test with `nginx -t`, then reload Nginx. Use Certbot with the Nginx plugin to request and renew a Let's Encrypt certificate:

```bash
sudo certbot --nginx -d example.com -d www.example.com
```

After changing the domain, rebuild the application with the correct `NEXT_PUBLIC_SITE_URL`.

## Updates and rollback

Build a fresh image after code or content changes. Keep the previous tagged image until the healthcheck passes. For rollback, point the Compose service back to the previous tag and recreate the container.
