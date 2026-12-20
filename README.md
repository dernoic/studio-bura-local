# Studio Bura

Portfolio site of Dora Ernoić, product designer. Live at [www.studiobura.com](https://www.studiobura.com).

The site presents digital product design case studies alongside interior and industrial design work. Each project has its own case study page, and the site keeps evolving as new projects and feedback come in.

## Stack

- React 18 and TypeScript, built with Vite
- Tailwind CSS with shadcn/ui components
- React Router for pages and project routes
- GitHub Pages hosting on a custom domain

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local address in the terminal.

## Build

```bash
npm run build
```

Builds the site into `dist/`, copies `CNAME`, adds a `404.html` so direct links to project pages work on GitHub Pages, and generates link-preview (Open Graph) pages with `scripts/generate-og-pages.mjs`.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`: a clean install, a build, and a publish of `dist/` to the `gh-pages` branch, which serves www.studiobura.com. There is no manual deploy step.

## Structure

| Path | What's in it |
| --- | --- |
| `src/pages/` | Home, project lists and the project detail page |
| `src/components/` | Site sections (hero, selected work, about, contact) and animations |
| `src/components/case-study/` | Reusable case study sections |
| `src/data/projects.ts` | All project and case study copy |
| `src/assets/projects/` | Project images |

Conventions for case study pages are in [`CLAUDE.md`](CLAUDE.md). Site maintenance changes go on a `maintenance/…` branch as a pull request.

## Rights

© Dora Ernoić. The code is public for reference. Images, case study content and design work are not licensed for reuse.
