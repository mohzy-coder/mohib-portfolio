// One-off: downscale the photography originals in /public to web sizes, in place.
// Longest edge -> 2400px, JPEG q82 (mozjpeg), EXIF orientation baked, metadata stripped.
// Cert badges are left untouched. Run: node scripts/resize-photos.mjs
import sharp from "sharp";
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const PUBLIC = path.resolve("public");
const FOLDERS = ["blackpool-uk", "istanbul-turkey", "seoul-south-korea", "tokyo-japan", "Street"];
const MAX = 2400;
const QUALITY = 82;

let count = 0;
let before = 0;
let after = 0;

for (const folder of FOLDERS) {
  const dir = path.join(PUBLIC, folder);
  let files;
  try {
    files = await readdir(dir);
  } catch {
    console.warn(`skip (missing): ${folder}`);
    continue;
  }
  for (const file of files) {
    if (!/\.jpe?g$/i.test(file)) continue;
    const fp = path.join(dir, file);
    // Read fully into memory first so we never hold a handle on the file we overwrite.
    const inputBuf = await readFile(fp);
    const sizeBefore = inputBuf.length;
    const meta = await sharp(inputBuf).metadata();
    const out = await sharp(inputBuf)
      .rotate() // bake EXIF orientation
      .resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: QUALITY, mozjpeg: true })
      .toBuffer();
    await writeFile(fp, out);
    before += sizeBefore;
    after += out.length;
    count++;
    console.log(
      `${folder}/${file}  ${(sizeBefore / 1048576).toFixed(1)}MB -> ${(out.length / 1024).toFixed(0)}KB` +
        `  (${meta.width}x${meta.height})`
    );
  }
}

console.log(
  `\n${count} files resized: ${(before / 1048576).toFixed(1)}MB -> ${(after / 1048576).toFixed(1)}MB`
);
