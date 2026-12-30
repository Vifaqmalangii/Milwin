import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const PUBLIC_DIR = path.resolve("public");
const SKIP_FILES = new Set([
  "favicon-16x16.png",
  "favicon-32x32.png",
  "favicon-48x48.png",
  "favicon.png",
]);

const WATERMARK_EXIF = {
  IFD0: {
    Copyright: "© 2026 Milwin Game (milwingames.pk) - All Rights Reserved",
    Artist: "Milwin Game Official",
    ImageDescription: "Official Milwin Game Asset - https://milwingames.pk",
    Software: "Milwin Media Guard",
  },
};

function collectImages(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectImages(fullPath));
    } else if (
      /\.(webp|png|jpe?g)$/i.test(entry.name) &&
      !SKIP_FILES.has(entry.name)
    ) {
      results.push(fullPath);
    }
  }
  return results;
}

async function main() {
  const files = collectImages(PUBLIC_DIR);
  let totalBefore = 0;
  let totalAfter = 0;
  let updated = 0;

  for (const filePath of files) {
    const input = fs.readFileSync(filePath);
    totalBefore += input.length;
    const ext = path.extname(filePath).toLowerCase();

    let pipeline = sharp(input).withExifMerge(WATERMARK_EXIF);
    if (ext === ".webp") {
      pipeline = pipeline.webp({ quality: 80, effort: 5 });
    } else if (ext === ".png") {
      pipeline = pipeline.png({ compressionLevel: 9 });
    } else {
      pipeline = pipeline.jpeg({ quality: 82, mozjpeg: true });
    }

    const output = await pipeline.toBuffer();
    const meta = await sharp(output).metadata();
    if (!meta.exif) {
      throw new Error(`Failed to embed EXIF watermark metadata in ${filePath}`);
    }

    fs.writeFileSync(filePath, output);
    totalAfter += output.length;
    updated += 1;
  }

  console.log(
    `Embedded EXIF watermark metadata in ${updated} images | Total size: ${(
      totalBefore / 1024
    ).toFixed(1)} KB -> ${(totalAfter / 1024).toFixed(1)} KB`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
