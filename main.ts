// Santal 33 at the kitchen table: a beginner perfume recipe.
//
// The entry is one short text (at most 1000 characters) written to
// /output/entry.txt. The recipe is a real 100 gram batch a first-time
// maker can weigh on a 0.1 g kitchen scale: 20 g of fragrance materials
// in 80 g of perfumer's alcohol, a normal eau de parfum strength.
//
// Proportions, so the blend reads the way Santal 33 does:
//   - sandalwood leads at 7 g, the creamy woody core everything sits on;
//   - cedarwood and papyrus (cypriol) dry it out, the pencil-shaving edge;
//   - iris and violet give the powdery, slightly floral heart;
//   - leather and ambroxan warm the base, skin-like rather than sweet;
//   - cardamom is only half a gram: a green sparkle on top, no more.
// Every amount is a clean half-gram step, and they add up to exactly
// 100.0 g with the alcohol, so a beginner never has to rescale anything.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Inspired by Santal 33: a kitchen-table batch (100 g)
You need a 0.1 g scale, glass jar, coffee filter, spray bottle.
Weigh into the jar:
7.0 g sandalwood oil (or Polysantol)
3.0 g cedarwood oil
2.5 g iris accord
2.0 g ambroxan (powder; stir till dissolved)
2.0 g leather accord
2.0 g papyrus (cypriol) oil
1.0 g violet accord
0.5 g cardamom oil
80.0 g perfumer's alcohol (or 190-proof grain alcohol)
Total: 100.0 g.
1. Stir the oils and accords together, add the alcohol, shake 30 seconds.
2. Seal, label with the date, and macerate in a dark cupboard for 2 weeks, shaking gently daily the first week. Week one smells harsh and boozy; normal, wait it out.
3. Chill overnight, filter through the coffee filter into the spray bottle, then cure 1 more week. Ready in 3 weeks: creamy sandalwood first, powdery iris and dry leather behind it.
Patch test before wearing: dab a drop inside your elbow and wait 24 hours. If the skin reddens or itches, do not wear it. Keep away from flame and eyes.
`;

// The gate takes 1 to 1000 characters; fail loudly here rather than
// ship a text the scorer would refuse.
if (recipe.length === 0 || recipe.length > 1000) {
  throw new Error(`recipe is ${recipe.length} characters, gate allows 1..1000`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
