import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Black Opium-inspired DIY perfume (30 g, about 35 ml, 20% concentrate)
Tools: 0.1 g kitchen scale, glass beaker, dark spray bottle, gloves.
Weigh into the beaker:
1.8 g coffee CO2 extract (black coffee)
1.4 g vanilla absolute
0.6 g jasmine absolute
0.5 g orange blossom absolute
0.5 g pear accord (10% ethyl 2-methylbutyrate in alcohol)
0.3 g pink pepper essential oil
0.5 g patchouli essential oil
0.4 g cedarwood essential oil
24.0 g perfumer's alcohol (95% ethanol)
Swirl until dissolved; warm thick vanilla in a warm-water bath, never over flame. Bottle and label with the date.
Macerate 3-4 weeks cool and dark: shake daily in week 1, then weekly. If cloudy, paper-filter, then rest 3 days to cure.
Patch test: dab inside the elbow, wait 24 hours; skip if red, itchy or burning. Avoid eyes and broken skin; keep from flames and children; never ingest. Coffee-vanilla leads, white flowers soften, pear/pink pepper sparkle.
`;

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
