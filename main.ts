// one-perfect-dish: writes the entry to /output/entry.txt
// make.fun bounty "One perfect dish — the Indonesian recipe" (u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3)
// Entry: full recipe text, 1–1000 chars (this recipe: 895 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "SOTO AYAM LAMONGAN — golden turmeric chicken soup (serves 4)\n\nIngredients: 500 g chicken thighs; 1.5 L water; 3 garlic cloves, 5 shallots, 2 cm ginger, 2 cm turmeric, 1 tsp coriander, 1/2 tsp white pepper — blended to a paste; 2 bay leaves, 2 lemongrass stalks (bruised), 2 lime leaves; salt and a pinch of sugar; 100 g rice vermicelli; 2 boiled eggs; bean sprouts; spring onion; fried shallots; lime wedges; sambal.\n\nSteps: 1. Simmer chicken in the water 25 min; shred the meat, keep the broth. 2. Fry the spice paste with bay, lemongrass and lime leaves until fragrant. 3. Stir the paste into the broth, season, simmer 10 min. 4. Soak vermicelli; blanch the sprouts. 5. Bowl: vermicelli, chicken, egg and sprouts; ladle over hot broth; top with spring onion, fried shallots, lime and sambal.\n\nThe broth smells of turmeric and lemongrass; the first spoonful is warm, sour and deeply comforting.";

const MAX_LEN = 1000;
if (ENTRY.length < 1 || ENTRY.length > MAX_LEN) {
  console.error(`entry length out of range: ${ENTRY.length} chars (must be 1–${MAX_LEN})`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
