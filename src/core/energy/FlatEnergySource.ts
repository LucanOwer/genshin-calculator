export interface FlatEnergySourceOptions {
  id: string;
  label: string;
  /** Flat energy granted per rotation, eg 2 energy per kill, burst refunds. */
  amount: number;
  /**
   * Whether this energy is multiplied by Energy Recharge. Most flat energy in
   * game (particles aside) does scale with ER, so this defaults to true. A few
   * niche sources do not; set false for those.
   */
  scalesWithER?: boolean;
}

/**
 * A non particle energy source in a rotation, eg the flat energy from defeating
 * an enemy, or a constellation that grants energy directly.
 */
export class FlatEnergySource {
  readonly id: string;
  readonly label: string;
  amount: number;
  scalesWithER: boolean;

  constructor(opts: FlatEnergySourceOptions) {
    this.id = opts.id;
    this.label = opts.label;
    this.amount = opts.amount;
    this.scalesWithER = opts.scalesWithER ?? true;
  }
}
