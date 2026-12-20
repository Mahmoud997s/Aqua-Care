import { readdir, rm, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const IMAGES_DIR = path.join(ROOT, "public", "images");
const TARGET_EXTENSIONS = new Set([".jpg", ".jpeg", ".png"]);

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(fullPath)));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }
  return files;
}

function getMaxWidth(filePath) {
  const normalized = filePath.replace(/\\/g, "/");
  if (normalized.includes("/banners/") || path.basename(normalized).startsWith("team-field-banner")) {
    return 1600;
  }
  return 1200;
}

async function main() {
  const allFiles = await walk(IMAGES_DIR);
  const candidates = allFiles.filter((file) => {
    const ext = path.extname(file).toLowerCase();
    const base = path.basename(file).toLowerCase();
    if (!TARGET_EXTENSIONS.has(ext)) return false;
    if (base === "og-cover.jpg" || base.startsWith("favicon-") || base.startsWith("apple-touch-icon")) {
      return false;
    }
    return true;
  });

  if (candidates.length === 0) {
    console.log("No .jpg/.jpeg/.png files left to convert under public/images.");
    return;
  }

  let totalBefore = 0;
  let totalAfter = 0;

  for (const srcPath of candidates) {
    const parsed = path.parse(srcPath);
    const outPath = path.join(parsed.dir, `${parsed.name}.webp`);
    const maxWidth = getMaxWidth(srcPath);
    const beforeSize = (await stat(srcPath)).size;

    await sharp(srcPath)
      .rotate()
      .resize({ width: maxWidth, withoutEnlargement: true })
      .webp({ quality: 84, effort: 6 })
      .toFile(outPath);

    const afterSize = (await stat(outPath)).size;
    await rm(srcPath);

    totalBefore += beforeSize;
    totalAfter += afterSize;

    const rel = path.relative(ROOT, outPath).replace(/\\/g, "/");
    console.log(`${rel}: ${(beforeSize / 1024).toFixed(1)} KB -> ${(afterSize / 1024).toFixed(1)} KB`);
  }

  console.log(
    `\nConverted ${candidates.length} images: ${(totalBefore / 1024 / 1024).toFixed(2)} MB -> ${(totalAfter / 1024 / 1024).toFixed(2)} MB`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
