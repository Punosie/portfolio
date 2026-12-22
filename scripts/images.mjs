// Makes the sizes that lib/imageLoader.ts asks for. Run after changing a screenshot.
import { readdir } from "node:fs/promises";
import sharp from "sharp";

const dir = "public/projects/";
const sizes = [640, 828, 1200, 1920]; // Same as deviceSizes in next.config.ts
const originals = (await readdir(dir)).filter((f) => /\.webp$/.test(f) && !/-\d+\.webp$/.test(f));
for (const file of originals)
  for (const width of sizes)
    await sharp(dir + file)
      .resize(width)
      .webp({ quality: 74, effort: 6 })
      .toFile(dir + file.replace(".webp", `-${width}.webp`));
