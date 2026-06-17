import type { ParticleSourceOptions } from "@core/energy";
import type { ParticleType } from "@core/types";

interface ParticleRowProps {
  source: ParticleSourceOptions;
  onChange: (next: ParticleSourceOptions) => void;
  onRemove: () => void;
}

const TYPE_LABELS: Record<ParticleType, string> = {
  same: "Same element (3.0)",
  off: "Off element (1.0)",
  nonElemental: "Non-elemental (2.0)",
};

/** One editable particle source row in the rotation editor. */
export function ParticleRow({ source, onChange, onRemove }: ParticleRowProps) {
  return (
    <div className="grid grid-cols-[1fr_auto_auto_auto_auto] items-center gap-3 rounded-lg bg-slate-900/60 px-3 py-2">
      <input
        value={source.label}
        onChange={(e) => onChange({ ...source, label: e.target.value })}
        className="rounded border border-slate-700 bg-slate-900 px-2 py-1 text-sm text-slate-100 outline-none focus:border-sky-400"
      />

      <select
        value={source.type}
        onChange={(e) =>
          onChange({ ...source, type: e.target.value as ParticleType })
        }
        className="rounded border border-slate-700 bg-slate-900 px-2 py-1 text-sm text-slate-100"
      >
        {(Object.keys(TYPE_LABELS) as ParticleType[]).map((t) => (
          <option key={t} value={t}>
            {TYPE_LABELS[t]}
          </option>
        ))}
      </select>

      <input
        type="number"
        min={0}
        step={0.5}
        value={source.count}
        onChange={(e) =>
          onChange({ ...source, count: parseFloat(e.target.value) || 0 })
        }
        className="w-16 rounded border border-slate-700 bg-slate-900 px-2 py-1 text-sm text-slate-100"
        title="Particles per rotation"
      />

      <label className="flex items-center gap-1 text-xs text-slate-400">
        <input
          type="checkbox"
          checked={source.onField ?? true}
          onChange={(e) => onChange({ ...source, onField: e.target.checked })}
        />
        on-field
      </label>

      <button
        onClick={onRemove}
        className="rounded px-2 py-1 text-sm text-slate-500 hover:text-rose-400"
        title="Remove source"
      >
        ✕
      </button>
    </div>
  );
}
