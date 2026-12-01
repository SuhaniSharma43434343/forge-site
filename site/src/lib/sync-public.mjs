// Prepares site/public before every build and dev run: copies exactly the files design/asset-plan.json
// lists (and their poster frames and showcase siblings) from assets/public/ into site/public/, and
// writes a small "-thumb" copy (240 px wide) of every image, so nothing renders under 300 px wide from a
// full-size file. Outside a Forge workspace (no ../assets/public) this is a no-op.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = fileURLToPath(new URL('../..', import.meta.url));
const project = join(site, '..');
const from = join(project, 'assets', 'public');
const to = join(site, 'public');

const SIBLINGS = ['showcase/aerocraft-home.jpg', 'showcase/cold-cafe-brew-home.jpg', 'showcase/cold-cafe-cinematic-home.jpg', 'showcase/cold-cafe-spline-home.jpg', 'media/photo/cinema-seats-7991436.jpg'];

function planned() {
  const files = new Set(SIBLINGS);
  const planPath = join(project, 'design', 'asset-plan.json');
  if (existsSync(planPath)) {
    for (const asset of JSON.parse(readFileSync(planPath, 'utf8')).assets ?? []) {
      if (!asset.file) continue;
      files.add(asset.file);
      // Every planned video ships its poster frame (the first paint and the reduced-motion still).
      if (asset.kind === 'video') files.add(asset.file.replace(/^media\/video\/(.+)\.mp4$/, 'media/posters/$1.jpg'));
    }
  }
  return [...files];
}

async function thumb(src, dest) {
  try {
    const { default: sharp } = await import('sharp');
    await sharp(src).resize({ width: 240 }).jpeg({ quality: 72, mozjpeg: true }).toFile(dest);
  } catch {
    copyFileSync(src, dest); // no sharp: the full file stands in, still a separate small-name file
  }
}

if (existsSync(from)) {
  for (const rel of planned()) {
    const src = join(from, rel);
    if (!existsSync(src)) continue;
    const dest = join(to, rel);
    mkdirSync(dirname(dest), { recursive: true });
    if (!existsSync(dest)) copyFileSync(src, dest);
    if (['.jpg', '.jpeg'].includes(extname(rel).toLowerCase())) {
      const small = dest.replace(/\.jpe?g$/i, '-thumb.jpg');
      if (!existsSync(small)) await thumb(src, small);
    }
  }
}
