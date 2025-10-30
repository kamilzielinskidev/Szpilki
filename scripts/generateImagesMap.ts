import fs from "fs/promises";
import path, { dirname } from "path";

const __dirname = dirname(new URL(import.meta.url).pathname);
const imagesDir = path.join(__dirname, "..", "assets", "images");

const files = await fs.readdir(imagesDir);
console.log({ files });

const imagesMap: Record<string, string> = {};

files.forEach((file) => {
  const key = path.parse(file).name;
  imagesMap[key] = `require('@/assets/images/${file}')`;
});

const mapContent = `export const imagesMap: Record<string, any> = {\n${Object.entries(
  imagesMap
)
  .map(([key, value]) => `  '${key}': ${value},`)
  .join("\n")}\n};\n`;

const outputPath = path.join(__dirname, "..", "imagesMap.ts");
await fs.writeFile(outputPath, mapContent, "utf8");
console.log("imagesMap.ts has been generated.");
