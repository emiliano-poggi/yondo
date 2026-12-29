# Illustrated Literary Adaptation System

Reusable editorial framework for the faithful visual adaptation of literary works. The repository currently hosts the project **Gli Orrori di Yondo** and the shared tools intended for future projects.

## Start here

- [Project Instructions](instructions/PROJECT_INSTRUCTIONS.md) — role, source hierarchy, workflow gates and editorial governance.
- [Operational skills](skills/) — six editorial skills plus the publishing procedure.
- [Art-direction template](templates/ART_DIRECTION_TEMPLATE.md) — reusable structure for a project-specific visual direction.
- [Project README template](templates/PROJECT_README_TEMPLATE.md)
- [Project metadata template](templates/PROJECT_METADATA_TEMPLATE.yml)
- [Website documentation](website/README.md)

## Editorial workflow

1. Narrative mapping.
2. Project-specific art direction: define, approve and record `ART_DIRECTION.md`.
3. Textual analysis of the exact source paragraphs.
4. Editorial planning and coverage of the source.
5. Autonomous illustration prompts.
6. Generation and review, only on explicit request.

Approval is phase-specific. A proposal is not an approval, and approval of one image does not authorize the next.

## Repository layout

```text
instructions/   Shared project instructions
skills/         Reusable operational procedures
templates/      Reusable project document templates
projects/       Project identity, metadata and public-facing copy
docs/           Existing Yondo editorial documents
prompts/        Existing versioned Yondo prompts
website/        Astro catalogue and project pages
.github/        GitHub Actions workflows
```

## Current project: Gli Orrori di Yondo

- [Project README](projects/gli-orrori-di-yondo/README.md)
- [Narrative map](docs/mappa-narrativa.md) — approved v1.0.
- [Art direction](docs/ART_DIRECTION.md) — approved v2.0 (2026-12-21).
- [Prompt archive](prompts/README.md).

The original EPUB is managed separately in the project's Library. It is not stored in this repository and must not be copied to the public site.

## Public website

The website is a **hybrid catalogue**: one central catalogue and a dedicated page for each approved project, including its approved illustration gallery.

- Framework: Astro static site generation.
- Hosting: GitHub Pages.
- Deployment: GitHub Actions.
- Public content source: `website/src/data/projects.json`.
- Project route: `/projects/<slug>/`.

A project appears only when its `publicationStatus` is exactly `approved`. Within an approved project, only illustrations whose `status` is exactly `approved` appear. Project-level approval and asset-level approval are separate.

Do not publish full source texts, EPUB/PDF files, private notes, working prompts or unapproved assets. Check rights and permissions before publishing protected text or third-party material.

### Enable GitHub Pages

In repository **Settings → Pages**, choose **GitHub Actions** as the deployment source. The workflow `.github/workflows/deploy-pages.yml` builds and deploys the site on relevant pushes to `main` and on manual dispatch. The first deployment requires Pages to be available for the repository's visibility and plan.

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

Keep the authoritative literary source in the project Library or other access-controlled storage. Record author, title, edition, publisher, year, language and stable paragraph references in project documentation. Repository references and summaries do not replace the source text.

## Status

The shared framework and initial website scaffold are committed. The Yondo project is currently marked `draft` for public publication; no illustrations are exposed until project and asset approvals are recorded.
