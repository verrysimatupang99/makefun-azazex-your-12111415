import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review = '2/5 stars: One hair on the sofa and I\'m "a menace"; her wet hair-hamster has lived on the shower wall since Tuesday. Warm laundry pile: five stars. Would shed here again.';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

const characterCount = Array.from(review).length;

if (characterCount < 1 || characterCount > 199 || review.includes("\n") || !review.trim()) {
  throw new Error(`invalid review length or shape: ${characterCount}`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, review, "utf8");
