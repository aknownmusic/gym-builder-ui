import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// ES module fix
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distPath = path.join(__dirname, "..", "dist");
const targetPath = path.join(
  __dirname,
  "..",
  "..",
  "prival-marketplace",
  "public",
  "gym-builder"
);

// 🗑 Verwijder oude build
if (fs.existsSync(targetPath)) {
  fs.rmSync(targetPath, { recursive: true, force: true });
}

// 📁 Maak nieuwe map
fs.mkdirSync(targetPath, { recursive: true });

// 📦 Kopieer dist → Next.js public
function copyRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });

  for (const file of fs.readdirSync(src)) {
    const srcFile = path.join(src, file);
    const destFile = path.join(dest, file);

    if (fs.lstatSync(srcFile).isDirectory()) {
      copyRecursive(srcFile, destFile);
    } else {
      fs.copyFileSync(srcFile, destFile);
    }
  }
}

copyRecursive(distPath, targetPath);

console.log("✅ Build copied to Next.js public/gym-builder");
