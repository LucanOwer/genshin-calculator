import { Character } from "../Character";

/**
 * Cyno, Electro polearm DPS. Burst "Sacred Rite: Wolf's Swiftness" costs 80
 * energy. The default rotation below is an illustrative on-field DPS pattern
 * with a light battery; the user can edit every number in the UI.
 */
export const cyno = new Character({
  id: "cyno",
  name: "Cyno",
  element: "Electro",
  rarity: 5,
  burstCost: 80,
  defaultRotation: {
    particleSources: [
      {
        id: "cyno-skill",
        label: "Cyno Skill (on-field, electro)",
        type: "same",
        count: 3,
        onField: true,
      },
      {
        id: "battery",
        label: "Electro battery (eg Fischl/Raiden)",
        type: "same",
        count: 3,
        onField: true,
      },
    ],
    flatSources: [
      {
        id: "favonius",
        label: "Favonius procs (approx)",
        amount: 0,
      },
    ],
  },
});
