import type { ParticleType } from "../types";

/** Base energy per particle before any Energy Recharge multiplier is applied. */
const PARTICLE_BASE_VALUE: Record<ParticleType, number> = {
  same: 3,
  off: 1,
  nonElemental: 2,
};

/**
 * The fraction of a particle's energy that off-field characters receive in a
 * full 4 person party. On-field collection (including funneling) gets 100%.
 */
export const DEFAULT_OFF_FIELD_FACTOR = 0.6;

export interface ParticleSourceOptions {
  id: string;
  label: string;
  type: ParticleType;
  /** Particles (or orbs) produced per rotation. */
  count: number;
  /** Orbs are worth 3x a particle. Defaults to false. */
  isOrb?: boolean;
  /**
   * True if the active character is on field when these are collected
   * (including funneling), so they get full value. False applies the off-field
   * penalty. Defaults to true.
   */
  onField?: boolean;
}

/**
 * One source of particles or orbs in a rotation, eg "Cyno skill: 3 electro
 * particles". Holds no Energy Recharge of its own; it only knows how much raw
 * energy it contributes so the EnergyCalculator can apply ER once at the end.
 */
export class ParticleSource {
  readonly id: string;
  readonly label: string;
  readonly type: ParticleType;
  count: number;
  isOrb: boolean;
  onField: boolean;

  constructor(opts: ParticleSourceOptions) {
    this.id = opts.id;
    this.label = opts.label;
    this.type = opts.type;
    this.count = opts.count;
    this.isOrb = opts.isOrb ?? false;
    this.onField = opts.onField ?? true;
  }

  /** Base energy of a single particle/orb from this source, before ER. */
  valuePerParticle(): number {
    const orbMultiplier = this.isOrb ? 3 : 1;
    return PARTICLE_BASE_VALUE[this.type] * orbMultiplier;
  }

  /**
   * Total base energy this source contributes per rotation, before ER but after
   * the off-field collection penalty.
   */
  baseEnergy(offFieldFactor = DEFAULT_OFF_FIELD_FACTOR): number {
    const collectionFactor = this.onField ? 1 : offFieldFactor;
    return this.valuePerParticle() * this.count * collectionFactor;
  }
}
