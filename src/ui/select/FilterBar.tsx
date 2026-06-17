import type { Element, WeaponType } from "@core/types";
import { ELEMENTS, WEAPON_TYPES } from "@core/types";
import { ELEMENT_STYLES } from "../theme/elements";

export interface SelectFilters {
  search: string;
  elements: Set<Element>;
  weapons: Set<WeaponType>;
  rarities: Set<4 | 5>;
}

interface FilterBarProps {
  filters: SelectFilters;
  onChange: (next: SelectFilters) => void;
}

function toggle<T>(set: Set<T>, value: T): Set<T> {
  const next = new Set(set);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return next;
}

const ELEMENT_ABBR: Record<Element, string> = {
  Pyro: "Py",
  Hydro: "Hy",
  Electro: "El",
  Cryo: "Cr",
  Anemo: "An",
  Geo: "Ge",
  Dendro: "De",
  Physical: "Ph",
};

const WEAPON_ABBR: Record<WeaponType, string> = {
  Sword: "Sw",
  Claymore: "Cl",
  Polearm: "Po",
  Bow: "Bo",
  Catalyst: "Ca",
};

/** Round toggle button used for every filter chip. */
function Chip({
  active,
  onClick,
  label,
  title,
  activeColor,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  title: string;
  activeColor?: string;
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={`flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold transition
        ${
          active
            ? "border-transparent text-slate-900"
            : "border-slate-700 text-slate-300 hover:border-slate-500"
        }`}
      style={active ? { backgroundColor: activeColor ?? "#7dd3fc" } : undefined}
    >
      {label}
    </button>
  );
}

/** Search field plus element, weapon, and rarity filter rows. */
export function FilterBar({ filters, onChange }: FilterBarProps) {
  const elementsFilter = ELEMENTS.filter((e) => e !== "Physical");

  return (
    <div className="rounded-2xl border border-slate-700/60 bg-slate-800/40 p-3">
      <div className="flex flex-wrap items-center gap-3">
        <input
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          placeholder="Search..."
          className="h-9 w-48 rounded-full border border-slate-700 bg-slate-900 px-4 text-sm text-slate-100 outline-none focus:border-sky-400"
        />

        <div className="flex items-center gap-1.5">
          {elementsFilter.map((el) => (
            <Chip
              key={el}
              active={filters.elements.has(el)}
              onClick={() => onChange({ ...filters, elements: toggle(filters.elements, el) })}
              label={ELEMENT_ABBR[el]}
              title={el}
              activeColor={ELEMENT_STYLES[el].color}
            />
          ))}
        </div>

        <div className="h-6 w-px bg-slate-700" />

        <div className="flex items-center gap-1.5">
          {WEAPON_TYPES.map((w) => (
            <Chip
              key={w}
              active={filters.weapons.has(w)}
              onClick={() => onChange({ ...filters, weapons: toggle(filters.weapons, w) })}
              label={WEAPON_ABBR[w]}
              title={w}
            />
          ))}
        </div>

        <div className="h-6 w-px bg-slate-700" />

        <div className="flex items-center gap-1.5">
          {([5, 4] as const).map((r) => (
            <Chip
              key={r}
              active={filters.rarities.has(r)}
              onClick={() => onChange({ ...filters, rarities: toggle(filters.rarities, r) })}
              label={String(r)}
              title={`${r} star`}
              activeColor={r === 5 ? "#f9b94e" : "#b884e0"}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
