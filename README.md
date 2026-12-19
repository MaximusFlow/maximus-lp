# maximus-lp

Landing page of Maximus Flow, served at `https://maximusflow.com`. Plain static HTML, CSS and JavaScript: no build step, no framework.

## Layout

- `index.html`, `privacidade.html`, `termos.html`, `cases/*.html`: the published pages.
- `assets/`: CSS, JavaScript, images, video. `robots.txt`, `sitemap.xml`, `llms.txt`, favicons and `site.webmanifest` sit at the root.
- `estudos/` and `hero-*.html`: drafts and studies. They live in the repository but never reach the site (`.dockerignore`).
- `deploy/`: how the page is served and deployed (see below).

## Preview locally

```bash
docker build -t maximus-lp . && docker run --rm -p 8080:8080 maximus-lp
```

Then open `http://localhost:8080`. This is exactly what production serves.

## Deploy

The repository is public. Nothing secret is ever committed (`.env*` is ignored).

- **Leads:** the forms post to a Google Apps Script bound to the "Leads" spreadsheet, which adds one row per lead. Its source is `deploy/leads.gs` (not served); after changing it, paste it in the spreadsheet's Apps Script editor and deploy a new version. The address is `LEAD_URL` in `assets/site.js`.
- **Image:** `Dockerfile` copies the pages into `nginxinc/nginx-unprivileged` (non-root, port 8080) with `deploy/nginx.conf`: security headers, a one-year cache for `/assets/`, revalidation for everything else, `/healthz`. HTTPS, HSTS and the `www` → apex redirect belong to the nginx in front on the server.
- **CI** (`.github/workflows/ci.yml`): every pull request builds the image, serves it and checks that the pages answer 200 and that drafts and repository files answer 404. Required to merge into `main`.
- **Deploy** (`.github/workflows/deploy.yml`): every push to `main` builds the arm64 image, pushes it to `ghcr.io/maximusflow/maximus-lp`, attests its provenance and writes the image digest into `deploy/compose.yml` on the `production` branch (`deploy/promote.sh`). Doco-CD on the server polls that branch every 3 minutes and applies it. CI never reaches the server.
- **`production` branch:** orphan, holds only what is in `deploy/production`. Only CI writes to it (ruleset; the deploy key is the only bypass). To change the compose file, change `deploy/production` on `main`.
- **Rollback** (`.github/workflows/rollback.yml`): run by hand with the digest of an earlier image. The next merge into `main` moves production forward again.
- **Settings the workflows need:** secret `PRODUCTION_DEPLOY_KEY`, the private half of a deploy key with write access that the `production` ruleset lets through. The GHCR package must be public (the server pulls without credentials).
- **Commits:** English, Conventional Commits, one line.
