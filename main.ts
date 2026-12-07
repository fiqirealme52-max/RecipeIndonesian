import { mkdirSync, writeFileSync } from "node:fs";

// One perfect Indonesian dish: Nasi Goreng, with amounts and clear steps.
const TEXT = `NASI GORENG — serves 2
Rice: 400g cold cooked jasmine rice (day-old). Spice paste: 3 shallots, 2 garlic cloves, 2 red chillies, 1 tsp shrimp paste, blended. Sauce: 2 tbsp kecap manis, 1 tbsp soy sauce, 1 tsp fish sauce. Extras: 2 eggs, 100g chicken, 2 spring onions, 1 tomato, cucumber, fried shallots, kerupuk.
Steps: 1) Fry the eggs, set aside. 2) Fry the paste in 2 tbsp oil until fragrant, 2 min. 3) Add chicken, cook through. 4) Add rice, toss on high heat 3 min. 5) Add sauces, stir until the grains turn glossy and smoky. 6) Serve with the fried egg on top, spring onions, tomato, cucumber, kerupuk and fried shallots.
Tip: cold rice is the secret — fresh rice turns to mush. The wok must be screaming hot for the smoky edge.`;

// The gate requires 1-1000 characters of non-whitespace UTF-8 text.
if (TEXT.length < 1 || TEXT.length > 1000 || !TEXT.trim()) {
  throw new Error("entry must be 1-1000 characters of non-whitespace text");
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(OUT, { recursive: true });
// Deterministic by design: no clock, no randomness, so both runs write
// the same bytes.
writeFileSync(OUT + "/entry.txt", TEXT, "utf8");
