import { ParticleSource } from "./ParticleSource";
import { FlatEnergySource } from "./FlatEnergySource";
import { DEFAULT_OFF_FIELD_FACTOR } from "./ParticleSource";

export interface EnergyResult {
  /** Burst energy cost being filled. */
  burstCost: number;
  /** Final Energy Recharge used for this result, eg 180 means 180%. */
  energyRecharge: number;
  /** Energy actually generated per rotation at that ER. */
  energyGenerated: number;
  /** Generated minus cost. Negative means the burst will not be ready. */
  surplus: number;
  /** True if energyGenerated >= burstCost. */
  meetsRequirement: boolean;
  /** Minimum Energy Recharge percent needed to exactly fill the burst. */
  requiredEnergyRecharge: number;
}

export interface EnergyCalculatorOptions {
  burstCost: number;
  particleSources?: ParticleSource[];
  flatSources?: FlatEnergySource[];
  /** Off-field collection factor, defaults to 0.6 for a full party. */
  offFieldFactor?: number;
}

/**
 * Computes Energy Recharge requirements for a single rotation.
 *
 * The model is deterministic: a rotation produces a fixed amount of base energy
 * from particles and flat sources, and Energy Recharge multiplies it. This is
 * the same shape the KQM sheet uses, just expressed as objects instead of
 * spreadsheet cells. It does not yet model particle fluid dynamics or wasted
 * energy past a full burst; those refinements come later.
 */
export class EnergyCalculator {
  readonly burstCost: number;
  readonly particleSources: ParticleSource[];
  readonly flatSources: FlatEnergySource[];
  readonly offFieldFactor: number;

  constructor(opts: EnergyCalculatorOptions) {
    this.burstCost = opts.burstCost;
    this.particleSources = opts.particleSources ?? [];
    this.flatSources = opts.flatSources ?? [];
    this.offFieldFactor = opts.offFieldFactor ?? DEFAULT_OFF_FIELD_FACTOR;
  }

  /** Base energy from all particle sources, before ER. */
  private particleBaseEnergy(): number {
    return this.particleSources.reduce(
      (sum, source) => sum + source.baseEnergy(this.offFieldFactor),
      0,
    );
  }

  /** Flat energy that is multiplied by ER, summed before ER. */
  private scalableFlatEnergy(): number {
    return this.flatSources
      .filter((s) => s.scalesWithER)
      .reduce((sum, s) => sum + s.amount, 0);
  }

  /** Flat energy that ignores ER. */
  private fixedFlatEnergy(): number {
    return this.flatSources
      .filter((s) => !s.scalesWithER)
      .reduce((sum, s) => sum + s.amount, 0);
  }

  /** Energy generated per rotation at a given Energy Recharge percent. */
  energyAtER(energyRechargePercent: number): number {
    const multiplier = energyRechargePercent / 100;
    const scalable = this.particleBaseEnergy() + this.scalableFlatEnergy();
    return multiplier * scalable + this.fixedFlatEnergy();
  }

  /**
   * Minimum Energy Recharge percent that fills the burst. Never returns below
   * 100 because every character already has 100% innate ER. Returns Infinity if
   * no ER scaling source exists and fixed energy alone cannot fill the burst.
   */
  requiredER(): number {
    const scalable = this.particleBaseEnergy() + this.scalableFlatEnergy();
    const fixed = this.fixedFlatEnergy();

    if (fixed >= this.burstCost) return 100;
    if (scalable <= 0) return Infinity;

    const requiredMultiplier = (this.burstCost - fixed) / scalable;
    return Math.max(100, requiredMultiplier * 100);
  }

  /** Full result evaluated against a specific current Energy Recharge. */
  evaluate(currentEnergyRecharge: number): EnergyResult {
    const energyGenerated = this.energyAtER(currentEnergyRecharge);
    return {
      burstCost: this.burstCost,
      energyRecharge: currentEnergyRecharge,
      energyGenerated,
      surplus: energyGenerated - this.burstCost,
      meetsRequirement: energyGenerated >= this.burstCost,
      requiredEnergyRecharge: this.requiredER(),
    };
  }
}
