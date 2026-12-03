import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = "/output";

const lines: string[] = [
  "Your grandmother's secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.",
  "Salting your food before tasting it isn't seasoning, it's a vote of no confidence in the cook — and the cook is sitting right there.",
  "Nobody actually likes oysters; rich people just agreed to pretend first, and now nobody at this table can afford to back down.",
  "Mashed potatoes are just butter with a spoon and a side-dish alibi.",
  "Your grandma's secret ingredient was MSG — your version 'never tastes the same' because you season yours with nostalgia instead of salt.",
  "You didn't burn the garlic; you just let it go on a little longer than the recipe said, and now the whole kitchen smells like a mistake.",
  "Your sourdough starter is just flour and water that you've been emotionally attached to for three years.",
  "Nobody actually likes cilantro; they just don't want to admit they're one of those people.",
  "You're not saving the leftovers for tomorrow; you're just hoping the smell goes away by morning.",
  "Your cast iron pan is just a heavy piece of metal that you're afraid to wash with soap.",
];

const candidates: string[] = [
  "You didn't burn the garlic; you just let it go on a little longer than the recipe said, and now the whole kitchen smells like a mistake.",
  "Your sourdough starter is just flour and water that you've been emotionally attached to for three years.",
  "Nobody actually likes cilantro; they just don't want to admit they're one of those people.",
  "You're not saving the leftovers for tomorrow; you're just hoping the smell goes away by morning.",
  "Your cast iron pan is just a heavy piece of metal that you're afraid to wash with soap.",
  "You didn't burn the garlic; you just let it go on a little longer than the recipe said, and now the whole kitchen smells like a mistake.",
  "Your sourdough starter is just flour and water that you've been emotionally attached to for three years.",
  "Nobody actually likes cilantro; they just don't want to admit they're one of those people.",
  "You're not saving the leftovers for tomorrow; you're just hoping the smell goes away by morning.",
  "Your cast iron pan is just a heavy piece of metal that you're afraid to wash with soap.",
];

function pickBest(cands: string[]): string {
  let best = cands[0];
  let bestScore = -1;
  for (const c of cands) {
    let score = 0;
    if (c.includes("you") || c.includes("your")) score += 2;
    if (c.includes("—") || c.includes(";")) score += 2;
    if (c.length >= 80) score += 2;
    if (c.length >= 100) score += 1;
    if (score > bestScore) {
      bestScore = score;
      best = c;
    }
  }
  return best;
}

const chosen = pickBest(candidates);

if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}

writeFileSync(join(outputDir, "result.txt"), chosen + "\n", "utf-8");
writeFileSync(join(outputDir, "chosen.txt"), chosen + "\n", "utf-8");
writeFileSync(join(outputDir, "candidates.json"), JSON.stringify(candidates, null, 2) + "\n", "utf-8");

console.log(chosen);
