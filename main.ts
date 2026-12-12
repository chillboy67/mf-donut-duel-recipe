// Entry for make.fun bounty u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7.
// Approach: one self-contained line/text, written verbatim to entry.txt;
// no external references, deterministic output (680 chars, max 2000).
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "Brown-butter glazed donuts (makes 12). Dough: 500g bread flour, 60g sugar, 7g instant yeast, 5g fine salt, 240ml warm milk (40C), 2 eggs, 60g soft butter. Mix flour, sugar, yeast, salt; add milk and eggs, knead 5 min; knead in butter, then 5 more min until smooth. Rise covered 1 hour, until doubled. Roll to 1.5cm, cut 8cm rings with 3cm holes, rest on floured parchment 30 min. Fry in 175C neutral oil, 60-75 seconds per side, until deep golden; drain on a rack. Glaze: brown 80g butter until nutty, whisk with 200g icing sugar, 3 tbsp milk, 1 tsp vanilla and a pinch of salt. Dip warm donuts once, let set 10 min, dip again. Eat within the hour, while the glaze still crackles.");

// Final text (680 characters) is the entry itself; wording kept
// tight so the joke/point lands in a single read.
