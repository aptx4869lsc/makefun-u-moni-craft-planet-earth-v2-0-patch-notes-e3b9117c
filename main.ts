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
  "The Michelin guy flew 6,000 miles for your truffle risotto and you served it with a smile that said 'I made this in 20 minutes.'",
  "You said 'I'm not hungry' — you're not hungry because you already ate your feelings at 4 PM, and we all saw the wrapper.",
  "Your sourdough starter is 3 years old and still tastes like a wet sock — the only thing it's proofing is your patience.",
  "You burned the garlic, the butter, and the bridge — pick one to save, and the garlic is already gone.",
  "The recipe says 'season to taste' — your taste is broken, and we're all paying the tax.",
  "You brought a store-bought pie to the potluck and called it 'rustic' — the crust cracked along the fold, and so did our trust.",
  "Your 'secret' spice blend is just paprika with a label that says 'imported' — the only secret is that you paid $14 for it.",
  "You said 'it needs to rest' — the roast has rested for 45 minutes, and so has my will to live.",
  "The soufflé fell because you opened the door — the soufflé fell because you opened the door, and the dog is now eating it.",
  "You call yourself a 'foodie' — you're a foodie the way a raccoon is a connoisseur of your trash.",
  "Your 'from scratch' pasta is just flour, water, and a lie we all agreed to swallow with the marinara.",
  "You said 'just one bite' — you said that about the last 4 dishes, and the plate is now a crime scene.",
  "The recipe card says 'serves 4' — it serves 4 the way a lifeboat serves 40, and we're all climbing in anyway.",
  "You seasoned it with 'a pinch' — a pinch is 0.3 grams, and you used a tablespoon, and the soup is now a weapon.",
  "Your 'grandmother's' casserole is from a box — the only thing she contributed was the box, and she's still proud.",
  "You said 'it's an acquired taste' — you're right, I acquired it against my will, and now I can't un-taste it.",
  "The chef de cuisine spent 9 hours on that plate and you called it 'a bit dry' — the bit dry is your palate, not the lamb.",
  "You brought a 2-liter of soda to a wine tasting and called it 'a vintage' — the vintage is the plastic, and it's collectible.",
  "Your 'slow-cooked' brisket was in the Crock-Pot for 3 hours — slow is a state of mind, and yours is fast.",
  "You said 'I don't cook' — you don't cook, you assemble, and the IKEA meatballs are the only thing you've ever built.",
  "The soufflé is a metaphor for your confidence — it rose because of the eggs, and it fell because of you.",
  "You seasoned the salad before tasting it — you seasoned the salad before tasting it, and the vinaigrette is now a war crime.",
  "Your 'homemade' bread is just a store loaf with a scoring pattern you copied off TikTok — the crust is lying, and so are you.",
];

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/planet-earth-v2-patch-notes.txt`, lines.join("\n") + "\n");
// revised in build pass 2: tightened output
