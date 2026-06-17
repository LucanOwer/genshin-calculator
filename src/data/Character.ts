import type { Element } from "@core/types";
import { ParticleSource, FlatEnergySource } from "@core/energy";
import type {
  ParticleSourceOptions,
  FlatEnergySourceOptions,
} from "@core/energy";

export interface CharacterRotationData {
  particleSources?: ParticleSourceOptions[];
  flatSources?: FlatEnergySourceOptions[];
}

export interface CharacterData {
  id: string;
  name: string;
  element: Element;
  rarity: 4 | 5;
  /** Energy cost of the character's Elemental Burst. */
  burstCost: number;
  /**
   * A sensible default rotation used to seed the energy calculator. These are
   * example numbers, not gospel; the UI lets the user edit them. Real per
   * character data will later come from a data import, not hand entry.
   */
  defaultRotation?: CharacterRotationData;
}

/**
 * A playable character. For the energy slice this mostly carries identity and
 * burst cost. As the engine grows it will also own base stats, talent scaling,
 * passives, and constellation effects, all loaded from the data layer.
 */
export class Character {
  readonly id: string;
  readonly name: string;
  readonly element: Element;
  readonly rarity: 4 | 5;
  readonly burstCost: number;
  readonly defaultRotation: CharacterRotationData;

  constructor(data: CharacterData) {
    this.id = data.id;
    this.name = data.name;
    this.element = data.element;
    this.rarity = data.rarity;
    this.burstCost = data.burstCost;
    this.defaultRotation = data.defaultRotation ?? {};
  }

  /** Build fresh ParticleSource objects from the default rotation. */
  defaultParticleSources(): ParticleSource[] {
    return (this.defaultRotation.particleSources ?? []).map(
      (opts) => new ParticleSource(opts),
    );
  }

  /** Build fresh FlatEnergySource objects from the default rotation. */
  defaultFlatSources(): FlatEnergySource[] {
    return (this.defaultRotation.flatSources ?? []).map(
      (opts) => new FlatEnergySource(opts),
    );
  }
}
