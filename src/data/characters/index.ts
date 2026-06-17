import type { Character } from "../Character";
import { cyno } from "./cyno";

/**
 * Registry of known characters. Adding a character is as simple as creating a
 * file like cyno.ts and listing it here. Later this gets replaced or backed by
 * a data import (genshin-db / Enka) rather than hand authored files.
 */
export const CHARACTERS: Character[] = [cyno];

export const CHARACTERS_BY_ID: Record<string, Character> = Object.fromEntries(
  CHARACTERS.map((c) => [c.id, c]),
);

export { cyno };
