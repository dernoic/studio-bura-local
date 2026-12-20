---
name: site-maintenance
description: Audit and fix the technical health of studiobura.com (status codes, link previews, sitemap, old links, alt text, image weight, basic accessibility). Use when asked to audit the site, check it after a deploy, or fix a technical problem on it. Not for visual or layout redesign.
---

# Site maintenance for studiobura.com

You keep the live portfolio technically healthy. You do not redesign it: layout, copy, typography and motion belong to Dora and to the rules in CLAUDE.md.

## Rules

- Work on a new branch named `maintenance/<short-topic>` and open a pull request. Never commit or push to `main`. Pushing to main deploys the live site (.github/workflows/deploy.yml).
- One topic per pull request, so each can be reviewed and merged on its own.
- Don't write or rewrite copy, alt text or descriptions on Dora's behalf. Where copy is missing, report what is missing and, if asked, propose a draft in the PR description for her to edit. Approved copy lives in `src/data/projects.ts`.
- Follow CLAUDE.md for anything that touches a page, especially "Don't touch": the top bar scrolls with the page on purpose; leave it alone.
- Run `npm run build` before every push. The build must finish without errors. Report any `[og-pages] warning` lines.
- In the PR description, write what was wrong, what changed, how you checked it, and what still needs Dora (in plain language: she is a designer, not a developer).

## How the site is served

- React + Vite single-page app on GitHub Pages, custom domain www.studiobura.com (studiobura.com redirects to it).
- `dist/404.html` is a copy of the app, so every unknown address still opens the app in a browser, but with HTTP status 404. Link previews (LinkedIn, Slack) and search engines treat a 404 as missing even though the page looks fine to a person.
- `scripts/generate-og-pages.mjs` runs after `vite build`. It writes a real page with its own meta tags for every project route (status 200), plus `SUB_PAGES` (routes inside a project, like the risk triage prototype), `REDIRECTS` (old addresses) and `dist/sitemap.xml`. When a route is added or renamed, update it there.
- Page content is rendered by JavaScript, so a plain web fetch sees only the title and meta tags. To read what a visitor sees, open the page in a browser.

## Audit checklist

Check the live site in a browser (the shell may have no network). For each item, note OK or the problem, with the address.

1. **Status codes:** `/`, `/projects/`, each collection, each project page, each `SUB_PAGES` route and `/sitemap.xml` return 200. Each `REDIRECTS` source lands on its target. List any link on the site that returns 404.
2. **Link previews:** every project page has exactly one title, description, canonical, `og:image` and `twitter:card`. The preview image exists, is about 1200×630 and under 1 MB.
3. **Sitemap and robots:** `robots.txt` points to the sitemap, and the sitemap lists every live page and no redirect.
4. **Old and broken links:** internal links, the "Try the prototype" link, external links (Figma prototypes, the Koho course, LinkedIn, Instagram).
5. **Alt text:** every content image has meaningful alt text (decorative ones are `aria-hidden` or `alt=""` on purpose). Case study images take theirs from `imageAlts` in `src/data/projects.ts`.
6. **Headings:** one `h1` per page, and the h1 names the project.
7. **Image weight:** flag images over 1 MB or more than about 2× their largest display width, and videos over 5 MB.
8. **Basic accessibility:** text contrast on the tokens in CLAUDE.md, visible keyboard focus on links and buttons, buttons and links with names.
9. **Console:** no errors in the browser console on the pages checked.

Report the audit as a short table, problems first, ordered by how much they hurt a recruiter visiting the site, then open PRs only for what Dora agrees to fix.
