/*
 * Responsive images for the static export (there is no image server on a static host).
 *
 * Every photo / logo in public/images is converted to WebP in several widths:
 *   public/images/hero.jpg → public/_img/hero.<hash>.<width>.webp
 * The hash comes from the file's content, so the files can be cached forever.
 * lib/generated/images.json tells the image loader which sizes exist.
 *
 * Runs before `next dev` and `next build` (see package.json). Photos uploaded in the
 * admin land in public/images and are picked up on the next build automatically.
 */
import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SOURCE = path.join(ROOT, "public", "images");
const OUTPUT = path.join(ROOT, "public", "_img");
const MANIFEST = path.join(ROOT, "lib", "generated", "images.json");

/** Keep in sync with deviceSizes + imageSizes in next.config.ts */
export const WIDTHS = [160, 320, 480, 640, 828, 1080, 1440, 1920, 2400];
const PHOTO_QUALITY = 72;
const GRAPHIC_QUALITY = 86;
const EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".tif", ".tiff"]);

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true }).catch(() => []);
  const files = await Promise.all(
    entries.map((entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) return walk(full);
      return EXTENSIONS.has(path.extname(entry.name).toLowerCase()) ? [full] : [];
    }),
  );
  return files.flat();
}

async function optimize(file) {
  const buffer = await fs.readFile(file);
  const hash = createHash("sha1").update(buffer).digest("hex").slice(0, 10);
  const relative = path.relative(SOURCE, file);
  const base = relative.replace(/\.[^.]+$/, "").replaceAll(path.sep, "-");
  const image = sharp(buffer, { failOn: "none" }).rotate();
  const { width = 0, hasAlpha } = await image.metadata();
  const quality = hasAlpha || file.endsWith(".png") ? GRAPHIC_QUALITY : PHOTO_QUALITY;

  // Never upscale: use the widths below the original, plus the original width itself.
  const widths = WIDTHS.filter((w) => w < width);
  if (!widths.length || widths.at(-1) < Math.min(width, WIDTHS.at(-1))) widths.push(Math.min(width, WIDTHS.at(-1)));

  await Promise.all(
    widths.map(async (w) => {
      const out = path.join(OUTPUT, `${base}.${hash}.${w}.webp`);
      try {
        await fs.access(out); // already generated (same content, same width)
      } catch {
        await image.clone().resize({ width: w, withoutEnlargement: true }).webp({ quality, effort: 5 }).toFile(out);
      }
    }),
  );

  return [`/images/${relative.split(path.sep).join("/")}`, { file: `${base}.${hash}`, widths }];
}

const started = Date.now();
await fs.mkdir(OUTPUT, { recursive: true });
await fs.mkdir(path.dirname(MANIFEST), { recursive: true });

const files = await walk(SOURCE);
const entries = [];
// A few at a time keeps memory low on small build machines.
for (let i = 0; i < files.length; i += 4) {
  entries.push(...(await Promise.all(files.slice(i, i + 4).map(optimize))));
}
const manifest = Object.fromEntries(entries.sort(([a], [b]) => a.localeCompare(b)));

// Remove variants of photos that were replaced or deleted.
const keep = new Set(Object.values(manifest).flatMap(({ file, widths }) => widths.map((w) => `${file}.${w}.webp`)));
for (const name of await fs.readdir(OUTPUT)) if (!keep.has(name)) await fs.rm(path.join(OUTPUT, name));

await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`Optimized ${files.length} images in ${((Date.now() - started) / 1000).toFixed(1)}s`);
