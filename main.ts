import { writeFileSync, mkdirSync } from "node:fs";

const outputDir = "/output";

const lines = [
  "Your grandma's secret ingredient was MSG — your version 'never tastes the same' because you season yours with nostalgia instead of salt.",
  "Your grandmother's secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.",
  "Salting your food before tasting it isn't seasoning, it's a vote of no confidence in the cook — and the cook is sitting right there.",
  "Nobody actually likes oysters; rich people just agreed to pretend first, and now nobody at this table can afford to back down.",
  "Mashed potatoes are just butter with a spoon and a side-dish alibi.",
  "Your mom's Sunday roast is just a turkey with a side of passive aggression, and the gravy is where she hides the guilt.",
  "You call it 'a family recipe' — it's just your aunt's ex-boyfriend's paella with a different name on the card.",
  "Your dad's famous BBQ ribs are just charcoal, regret, and three hours of him refusing to ask for help.",
  "The secret to your grandmother's pie crust is not the butter — it's that she never measured anything because she didn't trust you in the kitchen.",
  "You say you 'don't like cilantro' — you just don't want to admit your family's salsa has been getting worse since your cousin took over.",
  "Your aunt's fruitcake isn't a dessert, it's a threat: eat it or explain why you're not a good enough person.",
];

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/planet_earth_v2_patch_notes.txt", lines.join("\n") + "\n");
