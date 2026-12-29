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

## Content and approval
The catalogue is driven by `src/data/projects.json`. A project is rendered only when `publicationStatus` is exactly `approved`. Its gallery renders only entries whose `status` is exactly `approved`.

Project approval and illustration approval are separate. Do not add private source texts, EPUB/PDF files, internal prompts or editorial working notes to `public/`. Add only cleared public images and captions.

## GitHub Pages
The workflow in `.github/workflows/deploy-pages.yml` builds on pushes to `main` affecting website code or project metadata, then deploys the artifact. In repository Settings → Pages, select **GitHub Actions** as the build and deployment source. Pages must be available for the repository's visibility and plan.
