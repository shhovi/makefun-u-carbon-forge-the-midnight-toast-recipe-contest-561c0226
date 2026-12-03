import { mkdirSync, writeFileSync } from "node:fs";

const text = `Midnight Honey-Cheese Toast
You need: 1 slice of bread, 1 tbsp butter, 1 slice of cheese, 1 tsp honey.
1. Butter both sides of the bread, edge to edge.
2. Sizzle in a hot pan 1 minute per side until deeply golden and crisp.
3. Lay on the cheese, cover, and melt 1 minute until molten and bubbling.
4. Drizzle honey over the top and eat hot.
Crunchy, buttery, salty-sweet and gooey — grilled cheese moonlighting as dessert.`;

const characterCount = [...text].length;
if (characterCount < 1 || characterCount > 600) {
  throw new Error("Entry must be 1-600 characters.");
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}
if (text !== text.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", text + "\n", "utf8");
console.log(text);
console.log(`Characters: ${characterCount}`);
