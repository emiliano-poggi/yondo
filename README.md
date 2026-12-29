# Illustrated Literary Adaptation System

Reusable editorial framework for faithful visual adaptations of literary works. This repository hosts the shared system and the project **Gli Orrori di Yondo**.

## Start here
- [Project Instructions](instructions/PROJECT_INSTRUCTIONS.md)
- [Operational skills](skills/) — narrative mapping, art direction, textual analysis, editorial planning, prompting, image review and publishing.
- [Art-direction template](templates/ART_DIRECTION_TEMPLATE.md)
- [Project README template](templates/PROJECT_README_TEMPLATE.md)
- [Project metadata template](templates/PROJECT_METADATA_TEMPLATE.yml)
- [Website documentation](website/README.md)

## Editorial workflow
1. Narrative mapping.
2. Project-specific art direction: define, approve and record `ART_DIRECTION.md`.
3. Textual analysis of exact source paragraphs.
4. Editorial planning and paragraph coverage.
5. Autonomous illustration prompts.
6. Generation and review, only on explicit request.

Approval is phase-specific. A proposal is not an approval, and approval of one image does not authorize the next.

## Repository layout
```text
instructions/   Shared project instructions
skills/         Reusable operational procedures
templates/      Reusable project document templates
projects/       Project-specific documents, prompts and metadata
website/        Astro catalogue and project pages
.github/        GitHub Actions workflows
```

## Current project: Gli Orrori di Yondo
- [Project README](projects/gli-orrori-di-yondo/README.md)
- [Narrative map](projects/gli-orrori-di-yondo/docs/mappa-narrativa.md) — approved v1.0.
- [Art direction](projects/gli-orrori-di-yondo/docs/ART_DIRECTION.md) — approved v2.0 (2026-12-21).
- [Prompt archive](projects/gli-orrori-di-yondo/prompts/README.md).

All Yondo-specific material is grouped under `projects/gli-orrori-di-yondo/`: approved editorial documents, working documents and the complete versioned prompt archive. Shared instructions, skills and templates remain at repository level.

The original EPUB is managed separately in the project's Library at `/Progetti letterari/Gli Orrori di Yondo/Fonti/Clark Ashton Smith - Gli Orrori di Yondo (1979).epub`. It is not stored in this repository and must not be copied to the public site.

## Public website
The site is a **hybrid catalogue**: one central catalogue and a dedicated page for each approved project, with a gallery of individually approved illustrations.

- Framework: Astro static site generation.
- Hosting: GitHub Pages.
- Deployment: GitHub Actions.
- Canonical public metadata: each project's `projects/<slug>/project.yml`.
- Synchronization and validation: `website/scripts/sync-projects.mjs`.
- Project route: `/projects/<slug>/`.

A project appears only when `publication_status: approved`. Within an approved project, only illustrations whose `status: approved` appear. Project-level approval and asset-level approval are separate. Approved image paths must be stored under `website/public/projects/<slug>/`.

The repository is public: every file committed here, including project documents and working prompts, is publicly readable. The website publication filters do not make repository files private. Do not commit source texts, EPUB/PDF files, private notes, credentials or material that must remain confidential. Check rights and permissions before publishing protected text or third-party material.

### Enable GitHub Pages
In repository **Settings → Pages**, choose **GitHub Actions** as the deployment source. The workflow `.github/workflows/deploy-pages.yml` builds and deploys the site on relevant pushes to `main` and on manual dispatch. Pages must be available for the repository's visibility and plan.

### Run locally
```bash
cd website
npm install
npm run dev
```
Build and preview:
```bash
npm run build
npm run preview
```

## Source and Library policy
Keep the authoritative literary source in the project Library or other access-controlled storage. Record author, title, edition, publisher, year, language and stable paragraph references in project documentation. Repository summaries do not replace the source text.

## Status
The shared framework and website scaffold are committed. Yondo remains `draft` for public release; no illustrations are exposed until project and asset approvals are recorded.
