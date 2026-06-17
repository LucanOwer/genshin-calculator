import type { Element, WeaponType } from "@core/types";
import rosterData from "./roster.json";

/**
 * Lightweight display record for the character select grid. This is summary
 * data only (no stats or talents). Full per-character calc data lives in the
 * Character class. Today this comes from a bundled JSON file; later it gets
 * generated from genshin-db / game data instead of being hand maintained.
 */
export interface CharacterSummary {
  id: string;
  name: string;
  element: Element;
  rarity: 4 | 5;
  weaponType: WeaponType;
  /** Optional avatar URL. When absent the UI renders a styled placeholder. */
  iconUrl?: string;
}

export const ROSTER: CharacterSummary[] = (rosterData as CharacterSummary[])
  .slice()
  .sort((a, b) => a.name.localeCompare(b.name));

export const ROSTER_BY_ID: Record<string, CharacterSummary> = Object.fromEntries(
  ROSTER.map((c) => [c.id, c]),
);
