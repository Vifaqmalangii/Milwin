const fs = require("fs");
const path = require("path");

const p16 = "C:/Users/LENOVO/.gemini/antigravity/brain/45840921-76d6-408a-92a3-028927f416d6/.user_uploaded/media_1794654613732_1daf3918.png";
const p32 = "C:/Users/LENOVO/.gemini/antigravity/brain/45840921-76d6-408a-92a3-028927f416d6/.user_uploaded/media_1794654616889_7bdcd44b.png";
const p48 = "C:/Users/LENOVO/.gemini/antigravity/brain/45840921-76d6-408a-92a3-028927f416d6/.user_uploaded/media_1794654619527_2e15b6de.png";

const destDir = path.resolve(__dirname, "../public");

// 1. Copy PNGs directly to public/
fs.copyFileSync(p16, path.join(destDir, "favicon-16x16.png"));
fs.copyFileSync(p32, path.join(destDir, "favicon-32x32.png"));
fs.copyFileSync(p48, path.join(destDir, "favicon-48x48.png"));
fs.copyFileSync(p48, path.join(destDir, "favicon.png"));

console.log("PNG icons updated in public/");

// 2. Build multi-resolution favicon.ico containing 16, 32, and 48
const buf16 = fs.readFileSync(p16);
const buf32 = fs.readFileSync(p32);
const buf48 = fs.readFileSync(p48);

const images = [
  { width: 16, height: 16, data: buf16 },
  { width: 32, height: 32, data: buf32 },
  { width: 48, height: 48, data: buf48 }
];

const headerSize = 6;
const dirEntrySize = 16;
let offset = headerSize + dirEntrySize * images.length;

const header = Buffer.alloc(headerSize);
header.writeUInt16LE(0, 0); // Reserved
header.writeUInt16LE(1, 2); // Image type (1 = icon)
header.writeUInt16LE(images.length, 4); // Number of images

const entries = [];
for (const img of images) {
  const entry = Buffer.alloc(dirEntrySize);
  entry.writeUInt8(img.width, 0);
  entry.writeUInt8(img.height, 1);
  entry.writeUInt8(0, 2); // Color palette
  entry.writeUInt8(0, 3); // Reserved
  entry.writeUInt16LE(1, 4); // Color planes
  entry.writeUInt16LE(32, 6); // Bits per pixel
  entry.writeUInt32LE(img.data.length, 8); // Image data size
  entry.writeUInt32LE(offset, 12); // Offset
  offset += img.data.length;
  entries.push(entry);
}

const icoBuffer = Buffer.concat([header, ...entries, ...images.map(img => img.data)]);
fs.writeFileSync(path.join(destDir, "favicon.ico"), icoBuffer);
console.log("favicon.ico generated successfully, size:", icoBuffer.length);
