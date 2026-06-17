// Generate src/data/roster.json from genshin-db.
//
// Usage: npm run roster
//
// genshin-db is an offline data package (dev-only, not shipped). Re-run this
// when genshin-db updates to pick up newly released characters. The id is a
// kebab-case slug of the official name and is the canonical key used for
// portrait filenames (public/portraits/<id>.webp).

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import genshindb from "genshin-db";

// Highest released game version to include. Bump this each patch and re-run to
// pick up newly released characters; anything tagged newer is dropped.
const MAX_VERSION = "6.6";

/** Parse "6.6" -> [6, 6] for numeric comparison. */
function parseVersion(v) {
  const [major, minor] = String(v).split(".").map(Number);
  return [major || 0, minor || 0];
}

/** True if version a is released by version b (a <= b). */
function isReleased(a, b) {
  const [am, an] = parseVersion(a);
  const [bm, bn] = parseVersion(b);
  return am < bm || (am === bm && an <= bn);
}

const VALID_ELEMENTS = new Set([
  "Pyro",
  "Hydro",
  "Electro",
  "Cryo",
  "Anemo",
  "Geo",
  "Dendro",
]);
const VALID_WEAPONS = new Set(["Sword", "Claymore", "Polearm", "Bow", "Catalyst"]);

// Non-playable / special entries to skip (Travelers are multi-element).
const SKIP_NAMES = new Set(["Aether", "Lumine", "Traveler"]);

/** "Hu Tao" -> "hu-tao", "Kamisato Ayaka" -> "kamisato-ayaka". */
function slug(name) {
  return name
    .toLowerCase()
    .replace(/['".]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const names = genshindb.characters("names", { matchCategories: true });

const roster = [];
const skipped = [];

for (const name of names) {
  if (SKIP_NAMES.has(name)) {
    skipped.push(`${name} (special)`);
    continue;
  }
  const c = genshindb.characters(name);
  if (!c) {
    skipped.push(`${name} (no data)`);
    continue;
  }

  const element = c.elementText;
  const weaponType = c.weaponText;
  const rarity = c.rarity;

  if (!VALID_ELEMENTS.has(element) || !VALID_WEAPONS.has(weaponType) || (rarity !== 4 && rarity !== 5)) {
    skipped.push(`${name} (element=${element} weapon=${weaponType} rarity=${rarity})`);
    continue;
  }

  if (c.version && !isReleased(c.version, MAX_VERSION)) {
    skipped.push(`${name} (upcoming v${c.version})`);
    continue;
  }

  roster.push({ id: slug(name), name, element, rarity, weaponType });
}

roster.sort((a, b) => a.name.localeCompare(b.name));

// Guard against duplicate slugs.
const seen = new Map();
for (const c of roster) {
  if (seen.has(c.id)) {
    throw new Error(`Duplicate id "${c.id}" from "${c.name}" and "${seen.get(c.id)}"`);
  }
  seen.set(c.id, c.name);
}

const outPath = fileURLToPath(new URL("../src/data/roster.json", import.meta.url));
const json =
  "[\n" +
  roster
    .map(
      (c) =>
        `  ${JSON.stringify({ id: c.id, name: c.name, element: c.element, rarity: c.rarity, weaponType: c.weaponType })}`,
    )
    .join(",\n") +
  "\n]\n";
writeFileSync(outPath, json);

console.log(`Wrote ${roster.length} characters to src/data/roster.json`);
if (skipped.length) {
  console.log(`Skipped ${skipped.length}:`);
  for (const s of skipped) console.log(`  - ${s}`);
}
