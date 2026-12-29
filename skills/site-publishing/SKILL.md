# Skill — Site publishing

## Purpose
Build and publish a public catalogue with a dedicated page and gallery for each approved literary project.

## Architecture
One catalogue site (Astro static site generation) hosted on GitHub Pages. Each project has a route under `/projects/<slug>/`. The catalogue links to all eligible projects.

## Publication model
- Project metadata uses `publication_status: draft | approved`.
- Individual illustrations use `status: draft | approved`.
- Only approved projects and approved assets are rendered.
- Project-level approval does not automatically approve every image or caption.
- Never expose source texts, EPUB/PDF files, internal prompts, private notes or working documents by default.
- Verify rights and permissions before publishing copyrighted text or third-party assets.

## Procedure
1. Update project metadata and approved asset records.
2. Validate required fields, unique slugs and image paths.
3. Build the Astro site.
4. Fail the build on invalid metadata, missing approved image files or duplicate routes.
5. Deploy the static output to GitHub Pages using GitHub Actions.
6. Verify the deployment URL and workflow result.

## Output
A deployed catalogue and project pages, with public content traceable to approved project records.

## Approval gate
A successful build is not editorial approval. Publishing requires project-level approval and asset-level approval. Never mark a project approved merely to make it appear on the website.
