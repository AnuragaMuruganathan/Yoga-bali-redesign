import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const cache = path.join(root, ".cache", "originals");
const output = path.join(root, "public", "images");
const origin = "https://yogabali.com/wp-content/uploads";

const images = [
  ["hero", `${origin}/2026/04/ARS03420edited-scaled-e1775025625501.jpg`],
  ["training", `${origin}/2025/09/Beate-408-copy-2-2.avif`],
  ["teacher", `${origin}/2024/11/1-3-2048x1365.webp`],
  ["retreat", `${origin}/2025/09/WhatsApp-Image-2024-11-26-at-14.33.23_005e958d-e1756192405584.avif`],
  ["personal", `${origin}/2025/09/WhatsApp-Image-2025-01-16-at-20.23.13_fbfea4c1.avif`],
  ["retreat-main", `${origin}/2025/09/Beate-023web-e1756287561116.avif`],
  ["method", `${origin}/2026/04/ARS03127edited-scaled-e1775025090934.jpg`],
  ["bali-stay", `${origin}/2025/09/Unknown.avif`],
  ["bali-culture", `${origin}/2025/01/IMG-20241122-WA0090-e1736950757512.jpg`],
  ["bali-food", `${origin}/2025/05/4-2.webp`],
  ["bali-nature", `${origin}/2025/09/96f544b4-606c-4287-8ed3-7e8e4496288f.avif`],
  ["beate", `${origin}/2026/09/Beate-007-e1790744929191.jpg`],
  ["contact", `${origin}/2026/04/ARS02463edited-2048x1365.jpg`],
  ["voice-lisa", `${origin}/2025/09/WhatsApp-Image-2024-11-22-at-18.23.06_f8db8ff7.avif`],
  ["voice-norbert", `${origin}/2025/09/WhatsApp-Image-2024-11-25-at-11.54.16_7ff39874.avif`],
  ["voice-andrea", `${origin}/2025/09/WhatsApp-Image-2024-11-22-at-18.31.54_90df6113-2-e1757227569782.avif`],
];

const fonts = [
  ["Futura-Book.ttf", "https://cdn-ilekgop.nitrocdn.com/YHMeNcysOjIWdJQXpfPErtUyhpYoXljT/assets/static/optimized/rev-5a27b37/yogabali.com/wp-content/uploads/fonts/30/nitro-min-1455a5e-Futura-Book-font.ttf"],
  ["Futura-Light.ttf", "https://cdn-ilekgop.nitrocdn.com/YHMeNcysOjIWdJQXpfPErtUyhpYoXljT/assets/static/optimized/rev-5a27b37/yogabali.com/wp-content/uploads/fonts/30/nitro-min-1455a5e-89c6893e-154-futura-light-bt.ttf"],
  ["Futura-Heavy.ttf", "https://cdn-ilekgop.nitrocdn.com/YHMeNcysOjIWdJQXpfPErtUyhpYoXljT/assets/static/optimized/rev-5a27b37/yogabali.com/wp-content/uploads/fonts/30/nitro-min-1455a5e-557bc070-154-Futura-Heavy-font.ttf"],
];

async function download(url, destination) {
  try {
    const existing = await readFile(destination);
    if (existing.length > 0) return existing;
  } catch {}
  const response = await fetch(url, { headers: { "user-agent": "YogaBali redesign asset migration" } });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  const data = Buffer.from(await response.arrayBuffer());
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, data);
  return data;
}

await mkdir(cache, { recursive: true });
await mkdir(output, { recursive: true });

const manifest = {};
for (const [name, url] of images) {
  const extension = path.extname(new URL(url).pathname);
  const source = await download(url, path.join(cache, `${name}${extension}`));
  manifest[name] = { source: url, sourceBytes: source.length, variants: {} };
  for (const width of [720, 1400]) {
    const filename = `${name}-${width}.webp`;
    const target = path.join(output, filename);
    const result = await sharp(source)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78, effort: 5 })
      .toFile(target);
    manifest[name].variants[width] = {
      file: `/images/${filename}`,
      width: result.width,
      height: result.height,
      bytes: result.size,
    };
  }
  console.log(`Optimized ${name}`);
}

const logo = await download(`${origin}/2025/03/2-2.png`, path.join(cache, "logo.png"));
await sharp(logo).resize(256, 256).webp({ quality: 88 }).toFile(path.join(output, "logo.webp"));
manifest.logo = { source: `${origin}/2025/03/2-2.png`, sourceBytes: logo.length };

for (const [name, url] of fonts) {
  const data = await download(url, path.join(root, "public", "fonts", name));
  console.log(`Font ${name}: ${data.length} bytes`);
}

await writeFile(path.join(cache, "asset-manifest.json"), JSON.stringify(manifest, null, 2));
