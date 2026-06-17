import { describe, it, expect } from "vitest";
import { EnergyCalculator } from "./EnergyCalculator";
import { ParticleSource } from "./ParticleSource";
import { FlatEnergySource } from "./FlatEnergySource";

describe("EnergyCalculator", () => {
  it("scales particle energy by Energy Recharge", () => {
    // One same-element particle is worth 3 base energy. At 150% ER -> 4.5.
    const calc = new EnergyCalculator({
      burstCost: 80,
      particleSources: [
        new ParticleSource({ id: "p", label: "particle", type: "same", count: 1 }),
      ],
    });
    expect(calc.energyAtER(100)).toBeCloseTo(3);
    expect(calc.energyAtER(150)).toBeCloseTo(4.5);
  });

  it("applies the off-field penalty to off-field collection", () => {
    const onField = new ParticleSource({ id: "a", label: "on", type: "same", count: 1, onField: true });
    const offField = new ParticleSource({ id: "b", label: "off", type: "same", count: 1, onField: false });
    expect(onField.baseEnergy()).toBeCloseTo(3);
    expect(offField.baseEnergy()).toBeCloseTo(1.8); // 3 * 0.6
  });

  it("computes the required ER to fill a burst", () => {
    // 10 same-element particles = 30 base energy. 80 cost / 30 = 2.667x -> 266.7%.
    const calc = new EnergyCalculator({
      burstCost: 80,
      particleSources: [
        new ParticleSource({ id: "p", label: "particle", type: "same", count: 10 }),
      ],
    });
    expect(calc.requiredER()).toBeCloseTo(266.667);
  });

  it("never requires below 100% ER", () => {
    const calc = new EnergyCalculator({
      burstCost: 10,
      particleSources: [
        new ParticleSource({ id: "p", label: "particle", type: "same", count: 100 }),
      ],
    });
    expect(calc.requiredER()).toBe(100);
  });

  it("includes flat energy sources", () => {
    const calc = new EnergyCalculator({
      burstCost: 80,
      flatSources: [new FlatEnergySource({ id: "f", label: "refund", amount: 20 })],
      particleSources: [
        new ParticleSource({ id: "p", label: "particle", type: "same", count: 10 }),
      ],
    });
    // 30 base particle energy + 20 flat = 50 scalable. At 200% ER -> 100.
    expect(calc.energyAtER(200)).toBeCloseTo(100);
    expect(calc.evaluate(200).meetsRequirement).toBe(true);
    // At 140% ER -> 70, below the 80 cost.
    expect(calc.energyAtER(140)).toBeCloseTo(70);
    expect(calc.evaluate(140).meetsRequirement).toBe(false);
  });
});
