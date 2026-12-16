# CLAUDE.md

Context and rules for agents working on this repository. Read README.md for how deploy works.

## The repository is public

- Never commit secrets, tokens, keys, `.env` files, client data or internal notes. Assume everything pushed (branches, PRs, history) is read by anyone.
- Drafts in `estudos/` and `hero-*.html` are visible on GitHub but never served. Anything not meant to be public does not go into the repository at all.
- Run `gitleaks git .` before opening a pull request if anything config-like changed.

## How changes reach production

- Work on a branch, open a pull request into `main`. The `build` check (CI) must pass. Merge with squash.
- Merging into `main` publishes automatically: image → `production` branch → Doco-CD on main-server, live in about 3 minutes. There is no manual approval, so `main` must always be ready to go live.
- Never push to `production` and never edit it by hand. Its content comes only from `deploy/production` on `main`, written by CI.
- Rollback: the Rollback workflow with an earlier digest (listed in the history of the `production` branch).

## Rules for the site

- Static files only. No build step, no package manager, no server code. A new tool that needs a build is a decision for Gustavo and Marco, not a pull request.
- The canonical address is `https://maximusflow.com/` (no `www`, no trailing `index.html`). It appears in the `<head>` of each page, the JSON-LD, `og:url`/`og:image`/`twitter:image`, `robots.txt`, `sitemap.xml` and `llms.txt`: keep them in sync.
- `/assets/` is cached for a year. When a CSS or JS file changes, bump its `?v=` in every page that links it, or visitors keep the old file.
- A new page: add it to `sitemap.xml` (and `llms.txt` when relevant) and to the 200 list in `.github/workflows/ci.yml`.
- A new file that must not be served (study, source, unused asset): add it to `.dockerignore`. A new draft path: also add it to the 404 list in CI.
- Security headers are set in `deploy/nginx.conf` only. HTTPS, HSTS and the `www` redirect are on the server's nginx, not here.
- The container runs read-only, as a non-root user, with every capability dropped (`deploy/production/deploy/compose.yml`). Never add `ports`, volumes, `privileged` or anything that needs to write.

## Conventions

- Code, comments, file names, docs and commits in English. Page content is in Portuguese.
- Commits: Conventional Commits, one line, no co-author.
- GitHub Actions pinned by full SHA with the version in a comment. The default `GITHUB_TOKEN` is read-only; jobs ask for more only where needed.
- Base images pinned by version (Dependabot keeps them current: nginx stays on the stable 1.30 line).

## Where it runs

- Server: `main-server` (Oracle, arm64). Container `maximus-lp` on the Docker network `proxy`, behind the server's nginx (`conf.d/maximus-lp.conf`).
- Doco-CD stack `maximus-lp`, polling `refs/heads/production` of this repository.
- Infrastructure docs live outside this repository (Maximus Flow infra docs, maintained by the infra agent).
