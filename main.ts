import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `One kilo of pizza, over 130 g of protein, zero compromise. The base is 250 g flour, 200 g Greek yogurt and 150 g low-fat cottage cheese, kneaded into a dough that bakes crisp at 250°C in 12 minutes. On top: 150 ml tomato sauce, 200 g part-skim mozzarella, 150 g sliced chicken breast and a handful of spinach, finished with chilli flakes, basil and a drizzle of olive oil. It slices like a real pizza, chews like a real pizza, and eats like a cheat meal that happens to hit your macros. One tray, one home oven, no special equipment — bake it tonight and eat the whole kilo.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
