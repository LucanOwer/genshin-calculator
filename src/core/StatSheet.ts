import type { StatBag, StatKey } from "./types";

/**
 * Accumulates stat contributions from every source (character base, weapon,
 * artifacts, buffs) and resolves final values.
 *
 * For the energy slice we only need Energy Recharge, but the class is built to
 * hold any StatKey so the damage module can reuse it unchanged. Each character
 * starts at 100% Energy Recharge in game, so that base is applied here rather
 * than expecting every caller to remember it.
 */
export class StatSheet {
  private readonly contributions = new Map<StatKey, number>();

  /** Add a single stat contribution. Chainable. */
  add(key: StatKey, value: number): this {
    this.contributions.set(key, (this.contributions.get(key) ?? 0) + value);
    return this;
  }

  /** Merge a bag of contributions (eg a weapon or artifact stat block). */
  merge(bag: StatBag): this {
    for (const [key, value] of Object.entries(bag)) {
      if (value !== undefined) this.add(key as StatKey, value);
    }
    return this;
  }

  /** Raw summed contribution for a key, before any in-game base offset. */
  raw(key: StatKey): number {
    return this.contributions.get(key) ?? 0;
  }

  /**
   * Final Energy Recharge as a percentage, eg 180 means 180%.
   * Includes the innate 100% every character has.
   */
  energyRecharge(): number {
    return 100 + this.raw("energyRecharge");
  }

  /** Energy Recharge expressed as a multiplier on energy gains, eg 1.8. */
  energyRechargeMultiplier(): number {
    return this.energyRecharge() / 100;
  }
}
