import { mkdirSync, writeFileSync } from "node:fs";

// One reusable AI image formula: a measured face lock, a fixed 16:40
// style/light lock, named slots with defaults, three scenes, and a
// yes/no quality checklist. Written verbatim to /output/entry.txt.
const entry = `Paste verbatim; swap only [slots].
FACE: Ratna,57,Javanese; oval face, length 1.45x cheek width; eye gap 1.1 eye-widths; left brow higher; straight narrow nose; lips thin:full 1:1.6; mole 4mm left of nose; silver streak at right hairline, black low bun; porous matte skin.
STYLE+LIGHT: matte gouache, dry-brush grain, cotton paper; palette only #1E3A3A #C96F2E #E8DCC3 #7A2E2E; light fixed 16:40: key 3200K 10 o'clock/45deg, rim 5600K 4 o'clock, fill:key 1:4, teal-brown shadows.
TEMPLATE: FACE+STYLE/LIGHT+[SCENE=rainy market]+[POSE=3/4 view, chin level]+[WARDROBE=teal kebaya]+[CAMERA=50mm eye-level waist-up]; max 1 slot changed/image.
SCENES: 1 dawn kitchen, steam, mug; 2 midday crowd, buying mangoes; 3 night tram close-up, rain window, laughing: same mole/streak/ratios/light.
CHECK, any NO=reroll: eye gap 1.0-1.2? mole left, unmirrored? left brow higher? shadows toward 4? rim right hair? 4 hexes only? grain+pores? 5 fingers/hand?
REUSE: swap name+3 marks; ratios/palette/light stay.`;

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
} catch {
  // Fallback for local runs where /output is not writable.
  try {
    mkdirSync("output", { recursive: true });
    writeFileSync("output/entry.txt", entry, "utf8");
  } catch {
    // Nothing else to try; exit quietly.
  }
}
