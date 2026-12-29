# Website — editorial catalogue

Astro static site for a hybrid catalogue: one central index and a dedicated page for each approved literary project.

## Local development
```bash
cd website
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Content pipeline
The canonical metadata is each project's `projects/<slug>/project.yml`. Before development and build, `scripts/sync-projects.mjs` parses the YAML, validates required fields, unique slugs, allowed publication states and approved asset paths, then generates `src/data/projects.json`.

A project is rendered only when `publication_status` is exactly `approved`. Its gallery renders only entries whose `status` is exactly `approved`. Approved image paths must be stored under `public/projects/<slug>/`; the build fails if an approved asset is missing.

Project approval and illustration approval are separate. Do not add private source texts, EPUB/PDF files, internal prompts or editorial working notes to `public/`.

## GitHub Pages
The workflow in `.github/workflows/deploy-pages.yml` builds on pushes to `main` affecting website code or project metadata, then deploys the artifact. In repository Settings → Pages, select **GitHub Actions** as the build and deployment source. Pages must be available for the repository's visibility and plan.

## Deployment activation
The workflow attempts to enable the Pages site automatically when GitHub permissions and the repository plan allow it. If that operation is denied, enable Pages in repository Settings → Pages or use a public repository / eligible paid plan.
