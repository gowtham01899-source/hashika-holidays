
import sharp from "sharp";
import fs from "fs";
import path from "path";

const folder = "public/assets";

const images = [
  "50_seat.jpeg",
  "tempo-traveller.jpg",
  "hashika-logo.webp",
  "21_seat.png"
];

async function optimizeImages() {
  const outputFolder = path.join(folder, "optimized");

  if (!fs.existsSync(outputFolder)) {
    fs.mkdirSync(outputFolder, { recursive: true });
  }

  for (const filename of images) {
    const inputPath = path.join(folder, filename);
    const outputName = path.parse(filename).name + ".webp";
    const outputPath = path.join(outputFolder, outputName);

    try {
      await sharp(inputPath)
        .rotate()
        .webp({ quality: 88, effort: 6 })
        .toFile(outputPath);

      const originalSize = fs.statSync(inputPath).size;
      const optimizedSize = fs.statSync(outputPath).size;

      console.log(`\n${filename}`);
      console.log(`Original: ${(originalSize / 1024 / 1024).toFixed(2)} MB`);
      console.log(`Optimized: ${(optimizedSize / 1024 / 1024).toFixed(2)} MB`);
    } catch (error) {
      console.error(`Failed: ${filename}`, error.message);
    }
  }
}

optimizeImages();
