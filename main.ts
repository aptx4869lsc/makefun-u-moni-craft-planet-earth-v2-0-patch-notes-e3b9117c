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
  "You salt the soup before tasting it because you've already decided the cook failed, and the cook is your husband.",
  "Your sourdough starter is just flour and water you've been emotionally blackmailing for three years.",
  "You say you 'don't cook' — you just heat things up and call it a contribution, and the dog eats better than you do.",
  "The Michelin star on your fridge is from a gas station in 1998, and you've been using it to win arguments ever since.",
  "You call it 'a light salad' — it's a Caesar with croutons you bought at a markup and dressed up as homemade.",
  "Your paella is just rice that gave up halfway, and the socarrat is the only part you actually earned.",
  "You burn the garlic because you're texting, then blame the pan — the pan has been loyal to you for eleven years.",
  "Your 'secret' spice blend is just paprika and the fact that nobody ever checks the label.",
  "You say the cake is 'for the family' — it's for the Instagram post, and the family gets the box mix.",
  "You cook with wine because you're out of water, and you call it 'degenerate French' when the kids ask.",
  "Your slow cooker is a pot you bought to feel like a domestic goddess, and it's been on 'warm' since Thanksgiving.",
  "You call it 'a pinch of salt' — it's a fistful, and you're seasoning for an army that isn't coming.",
  "Your risotto is just rice that you stirred while crying, and the Parmesan is how you hide the tears.",
];

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/planet-earth-v2-patch-notes.txt`, lines.join("\n") + "\n", "utf8");
