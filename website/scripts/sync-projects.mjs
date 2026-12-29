import { readdir, readFile, writeFile, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";

const websiteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const projectsDir = path.resolve(websiteDir, "..", "projects");
const outputFile = path.join(websiteDir, "src", "data", "projects.json");
const slugs = new Set();

function fail(message) {
  console.error(`Content validation failed: ${message}`);
  process.exitCode = 1;
  throw new Error(message);
}

function safePublicAsset(asset, slug, label) {
  if (typeof asset !== "string" || !asset.startsWith(`/projects/${slug}/`) || asset.includes("..")) {
    fail(`${slug}: ${label} must be a public path under /projects/${slug}/`);
  }
  return path.join(websiteDir, "public", asset.replace(/^\/+/, ""));
}

const entries = await readdir(projectsDir, { withFileTypes: true });
const projects = [];

for (const entry of entries.filter((item) => item.isDirectory())) {
  const metadataPath = path.join(projectsDir, entry.name, "project.yml");
  let raw;
  try {
    raw = await readFile(metadataPath, "utf8");
  } catch {
    continue;
  }

  const metadata = YAML.parse(raw);
  if (!metadata || typeof metadata !== "object") fail(`${entry.name}: project.yml must contain a YAML object`);
  const { slug, title, author, description, publication_status: publicationStatus, illustrations = [] } = metadata;

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug ?? "")) fail(`${entry.name}: invalid or missing slug`);
  if (slugs.has(slug)) fail(`duplicate project slug: ${slug}`);
  slugs.add(slug);
  if (!title || !author || !description) fail(`${slug}: title, author and description are required`);
  if (!["draft", "approved"].includes(publicationStatus)) fail(`${slug}: publication_status must be draft or approved`);
  if (!Array.isArray(illustrations)) fail(`${slug}: illustrations must be an array`);

  const publicIllustrations = [];
  for (const [index, item] of illustrations.entries()) {
    if (!["draft", "approved"].includes(item.status)) fail(`${slug}: illustration ${index + 1} has invalid status`);
    if (item.status === "approved") {
      const assetPath = safePublicAsset(item.image, slug, `illustration ${index + 1} image`);
      try { await access(assetPath); } catch { fail(`${slug}: approved illustration asset not found: ${item.image}`); }
    }
    publicIllustrations.push({
      status: item.status,
      image: item.image ?? null,
      alt: item.alt ?? "",
      title: item.title ?? "",
      caption: item.caption ?? ""
    });
  }

  if (publicationStatus === "approved" && metadata.cover) {
    const coverPath = safePublicAsset(metadata.cover, slug, "cover");
    try { await access(coverPath); } catch { fail(`${slug}: approved cover asset not found: ${metadata.cover}`); }
  }

  projects.push({
    slug,
    title,
    author,
    language: metadata.language ?? "und",
    description,
    publicDescription: metadata.public_description ?? "",
    publicationStatus,
    projectStatus: metadata.project_status ?? "in_progress",
    artDirectionVersion: metadata.art_direction_version ?? null,
    cover: metadata.cover ?? null,
    links: metadata.links ?? [],
    illustrations: publicIllustrations
  });
}

projects.sort((a, b) => a.title.localeCompare(b.title, "it"));
await writeFile(outputFile, JSON.stringify(projects, null, 2) + "\n", "utf8");
console.log(`Validated and synchronized ${projects.length} project(s) into src/data/projects.json`);
