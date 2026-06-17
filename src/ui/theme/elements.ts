import type { Element } from "@core/types";

/**
 * Per-element colour used across the UI (filters, badges, slot accents).
 * Colours approximate the in-game element palette. No glyphs/emojis; character
 * portraits will be supplied as images later.
 */
export interface ElementStyle {
  /** Solid accent colour (text, rings, active chips). */
  color: string;
  /** Soft translucent tint for subtle fills. */
  soft: string;
  /** Base card background tint per element. */
  base: string;
}

export const ELEMENT_STYLES: Record<Element, ElementStyle> = {
  Pyro: { color: "#ef7a52", soft: "rgba(239,122,82,0.15)", base: "rgba(239,122,82,0.28)" },
  Hydro: { color: "#4cc2f1", soft: "rgba(76,194,241,0.15)", base: "rgba(76,194,241,0.28)" },
  Electro: { color: "#b884e0", soft: "rgba(184,132,224,0.15)", base: "rgba(184,132,224,0.28)" },
  Cryo: { color: "#9fd6e3", soft: "rgba(159,214,227,0.15)", base: "rgba(159,214,227,0.28)" },
  Anemo: { color: "#74c8a8", soft: "rgba(116,200,168,0.15)", base: "rgba(116,200,168,0.28)" },
  Geo: { color: "#f9b94e", soft: "rgba(249,185,78,0.15)", base: "rgba(249,185,78,0.28)" },
  Dendro: { color: "#a5c83b", soft: "rgba(165,200,59,0.15)", base: "rgba(165,200,59,0.28)" },
  Physical: { color: "#b8c0cc", soft: "rgba(184,192,204,0.15)", base: "rgba(184,192,204,0.28)" },
};
