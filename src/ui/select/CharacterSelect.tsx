import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ROSTER } from "@data/roster";
import type { CharacterSummary } from "@data/roster";
import { portraitUrl } from "@data/portraits";
import { ELEMENT_STYLES } from "../theme/elements";
import { CharacterCard } from "./CharacterCard";
import { FilterBar } from "./FilterBar";
import type { SelectFilters } from "./FilterBar";

interface CharacterSelectProps {
  /** Characters already on the team; shown as "Added" and not pickable. */
  excludeIds?: string[];
  /** Which team slot is being filled (for the header), 1-based. */
  slotNumber?: number;
  /** Confirm a single character pick. */
  onConfirm: (character: CharacterSummary) => void;
  /** Back to the team without picking. */
  onCancel?: () => void;
}

const EMPTY_FILTERS: SelectFilters = {
  search: "",
  elements: new Set(),
  weapons: new Set(),
  rarities: new Set(),
};

/**
 * Pick a single character for one team slot. Clicking a card stages it; a bar
 * at the bottom confirms the pick. Other cards dim while a pick is staged, but
 * the staged card stays in full colour.
 */
export function CharacterSelect({
  excludeIds = [],
  slotNumber,
  onConfirm,
  onCancel,
}: CharacterSelectProps) {
  const [filters, setFilters] = useState<SelectFilters>(EMPTY_FILTERS);
  const [pendingId, setPendingId] = useState<string | null>(null);

  const excluded = useMemo(() => new Set(excludeIds), [excludeIds]);

  const filtered = useMemo(() => {
    const search = filters.search.trim().toLowerCase();
    return ROSTER.filter((c) => {
      if (search && !c.name.toLowerCase().includes(search)) return false;
      if (filters.elements.size && !filters.elements.has(c.element)) return false;
      if (filters.weapons.size && !filters.weapons.has(c.weaponType)) return false;
      if (filters.rarities.size && !filters.rarities.has(c.rarity)) return false;
      return true;
    });
  }, [filters]);

  const pending = pendingId ? ROSTER.find((c) => c.id === pendingId) ?? null : null;

  const hasFilters =
    filters.elements.size > 0 ||
    filters.weapons.size > 0 ||
    filters.rarities.size > 0 ||
    Boolean(filters.search);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-4 p-6 pb-28">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {onCancel && (
            <button
              onClick={onCancel}
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-300 hover:border-slate-500"
            >
              Back
            </button>
          )}
          <h1 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">
            {slotNumber ? `Select Character for Slot ${slotNumber}` : "Select Character"}
          </h1>
        </div>
      </header>

      <FilterBar filters={filters} onChange={setFilters} />

      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>{filtered.length} characters</span>
        {hasFilters && (
          <button
            onClick={() => setFilters(EMPTY_FILTERS)}
            className="text-slate-400 hover:text-sky-300"
          >
            Clear filters
          </button>
        )}
      </div>

      <div className="grid grid-cols-4 gap-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7">
        {filtered.map((c) => (
          <CharacterCard
            key={c.id}
            character={c}
            added={excluded.has(c.id)}
            highlighted={pendingId === c.id}
            dimmed={pendingId !== null && pendingId !== c.id && !excluded.has(c.id)}
            onClick={() => setPendingId(c.id)}
          />
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full py-12 text-center text-sm text-slate-500">
            No characters match these filters.
          </p>
        )}
      </div>

      {/* bottom confirmation bar */}
      <AnimatePresence>
        {pending && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 34 }}
            className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-700 bg-slate-900/95 backdrop-blur"
          >
            <div className="mx-auto flex max-w-6xl items-center gap-4 px-6 py-3">
              <div
                className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg"
                style={{ backgroundColor: ELEMENT_STYLES[pending.element].base }}
              >
                <img
                  src={portraitUrl(pending.id)}
                  alt={pending.name}
                  className="h-full w-full object-contain p-1"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                />
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-slate-100">{pending.name}</div>
                <div className="text-xs text-slate-400">
                  {pending.rarity}★ {pending.element} · {pending.weaponType}
                </div>
              </div>
              <button
                onClick={() => setPendingId(null)}
                className="rounded-lg px-4 py-2 text-sm text-slate-300 hover:text-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={() => onConfirm(pending)}
                className="rounded-full bg-sky-500 px-6 py-2 text-sm font-semibold text-slate-900 hover:bg-sky-400"
              >
                Add to Team
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
