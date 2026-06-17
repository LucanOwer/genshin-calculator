/**
 * Core domain types shared across the whole calc engine.
 *
 * This file is intentionally UI-free and data-source-free. Everything here is
 * plain data so the engine classes can be unit tested and reused by the energy
 * module today and the damage/reaction modules later.
 */

export type Element =
  | "Pyro"
  | "Hydro"
  | "Electro"
  | "Cryo"
  | "Anemo"
  | "Geo"
  | "Dendro"
  | "Physical";

export const ELEMENTS: Element[] = [
  "Pyro",
  "Hydro",
  "Electro",
  "Cryo",
  "Anemo",
  "Geo",
  "Dendro",
  "Physical",
];

export type WeaponType = "Sword" | "Claymore" | "Polearm" | "Bow" | "Catalyst";

export const WEAPON_TYPES: WeaponType[] = [
  "Sword",
  "Claymore",
  "Polearm",
  "Bow",
  "Catalyst",
];

/**
 * Stat keys the engine understands. This is deliberately small for the energy
 * slice. Damage stats (critRate, dmgBonus, reactionBonus, and so on) get added
 * to this union as the engine grows. Keeping every stat in one union lets the
 * StatSheet treat all buffs uniformly.
 */
export type StatKey =
  | "baseHP"
  | "baseATK"
  | "baseDEF"
  | "hpFlat"
  | "atkFlat"
  | "defFlat"
  | "hpPct"
  | "atkPct"
  | "defPct"
  | "energyRecharge"
  | "elementalMastery";

/** A sparse bag of stat contributions. Missing keys are treated as 0. */
export type StatBag = Partial<Record<StatKey, number>>;

/**
 * How a particle relates to the on-field character's element when collected.
 *  same: particle element matches the character (3.0 base energy)
 *  off:  particle element differs (1.0 base energy)
 *  nonElemental: colourless particle, eg from Favonius (2.0 base energy)
 */
export type ParticleType = "same" | "off" | "nonElemental";
