import { useMemo, useState } from "react";
import {
  EnergyCalculator,
  ParticleSource,
  FlatEnergySource,
} from "@core/energy";
import type { ParticleSourceOptions } from "@core/energy";
import { CHARACTERS, CHARACTERS_BY_ID } from "@data/characters";
import { Card } from "./components/Card";
import { NumberField } from "./components/NumberField";
import { ParticleRow } from "./components/ParticleRow";

/**
 * First vertical slice: pick a character, edit their rotation, and see the
 * Energy Recharge they need versus what their current build provides. This
 * screen is pure UI; all the maths lives in the core EnergyCalculator class.
 */
export function EnergyCalculatorScreen() {
  const [characterId, setCharacterId] = useState(CHARACTERS[0].id);
  const character = CHARACTERS_BY_ID[characterId];

  const [currentER, setCurrentER] = useState(160);
  const [particles, setParticles] = useState<ParticleSourceOptions[]>(
    character.defaultRotation.particleSources ?? [],
  );
  const [flatEnergy, setFlatEnergy] = useState(0);

  // Re-seed the rotation when the character changes.
  function selectCharacter(id: string) {
    setCharacterId(id);
    const next = CHARACTERS_BY_ID[id];
    setParticles(next.defaultRotation.particleSources ?? []);
  }

  const result = useMemo(() => {
    const calc = new EnergyCalculator({
      burstCost: character.burstCost,
      particleSources: particles.map((p) => new ParticleSource(p)),
      flatSources: flatEnergy
        ? [new FlatEnergySource({ id: "flat", label: "Flat energy", amount: flatEnergy })]
        : [],
    });
    return calc.evaluate(currentER);
  }, [character, particles, flatEnergy, currentER]);

  function addParticle() {
    setParticles((prev) => [
      ...prev,
      {
        id: `p-${Date.now()}`,
        label: "New source",
        type: "same",
        count: 1,
        onField: true,
      },
    ]);
  }

  const requiredText = Number.isFinite(result.requiredEnergyRecharge)
    ? `${result.requiredEnergyRecharge.toFixed(1)}%`
    : "unreachable";

  return (
    <div className="mx-auto grid max-w-5xl gap-6 p-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="flex flex-col gap-6">
        <Card title="Character">
          <div className="flex flex-wrap items-end gap-4">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-medium text-slate-400">Character</span>
              <select
                value={characterId}
                onChange={(e) => selectCharacter(e.target.value)}
                className="rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-slate-100"
              >
                {CHARACTERS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            <div className="text-sm text-slate-400">
              <div>
                Element: <span className="text-slate-200">{character.element}</span>
              </div>
              <div>
                Burst cost:{" "}
                <span className="text-slate-200">{character.burstCost}</span>
              </div>
            </div>
          </div>
        </Card>

        <Card title="Rotation: particle sources">
          <div className="flex flex-col gap-2">
            {particles.length === 0 && (
              <p className="text-sm text-slate-500">No particle sources yet.</p>
            )}
            {particles.map((p, i) => (
              <ParticleRow
                key={p.id}
                source={p}
                onChange={(next) =>
                  setParticles((prev) => prev.map((x, j) => (j === i ? next : x)))
                }
                onRemove={() =>
                  setParticles((prev) => prev.filter((_, j) => j !== i))
                }
              />
            ))}
            <button
              onClick={addParticle}
              className="mt-2 self-start rounded-lg border border-slate-600 px-3 py-1.5 text-sm text-slate-300 hover:border-sky-400 hover:text-sky-300"
            >
              + Add particle source
            </button>
          </div>
        </Card>

        <Card title="Other inputs">
          <div className="grid grid-cols-2 gap-4">
            <NumberField
              label="Current Energy Recharge"
              value={currentER}
              onChange={setCurrentER}
              min={100}
              step={1}
              suffix="%"
            />
            <NumberField
              label="Flat energy per rotation"
              value={flatEnergy}
              onChange={setFlatEnergy}
              min={0}
              step={1}
            />
          </div>
        </Card>
      </div>

      <div className="lg:sticky lg:top-6 lg:self-start">
        <Card title="Result">
          <div
            className={`mb-5 rounded-xl px-4 py-5 text-center ${
              result.meetsRequirement
                ? "bg-emerald-500/15 text-emerald-300"
                : "bg-rose-500/15 text-rose-300"
            }`}
          >
            <div className="text-xs uppercase tracking-wide opacity-80">
              {result.meetsRequirement ? "Burst ready on cooldown" : "Not enough energy"}
            </div>
            <div className="mt-1 text-3xl font-bold">{requiredText}</div>
            <div className="text-xs opacity-80">Energy Recharge required</div>
          </div>

          <dl className="space-y-2 text-sm">
            <Stat label="Burst cost" value={result.burstCost.toFixed(0)} />
            <Stat label="Current ER" value={`${result.energyRecharge.toFixed(0)}%`} />
            <Stat
              label="Energy generated / rotation"
              value={result.energyGenerated.toFixed(1)}
            />
            <Stat
              label="Surplus"
              value={result.surplus.toFixed(1)}
              tone={result.surplus >= 0 ? "good" : "bad"}
            />
          </dl>

          <p className="mt-5 text-xs leading-relaxed text-slate-500">
            Deterministic model: particles and flat energy are multiplied by
            Energy Recharge. Off-field collection uses the 60% party penalty.
            Fluid dynamics and wasted overflow are not modelled yet.
          </p>
        </Card>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "good" | "bad";
}) {
  const toneClass =
    tone === "good" ? "text-emerald-300" : tone === "bad" ? "text-rose-300" : "text-slate-200";
  return (
    <div className="flex items-center justify-between border-b border-slate-700/40 pb-2">
      <dt className="text-slate-400">{label}</dt>
      <dd className={`font-medium ${toneClass}`}>{value}</dd>
    </div>
  );
}
