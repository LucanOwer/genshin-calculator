import type { CharacterSummary } from "@data/roster";
import { TeamSlot } from "./TeamSlot";

interface TeamScreenProps {
  team: (CharacterSummary | null)[];
  onAddSlot: (index: number) => void;
  onRemoveSlot: (index: number) => void;
  onCalculate: () => void;
}

/**
 * The team hub: four slots plus a calculate action. Tapping an empty slot opens
 * the character screen to fill it, one character at a time.
 */
export function TeamScreen({ team, onAddSlot, onRemoveSlot, onCalculate }: TeamScreenProps) {
  const count = team.filter(Boolean).length;

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">
          Your Team
        </h1>
        <span className="text-sm text-slate-400">{count}/4</span>
      </header>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {team.map((character, i) => (
          <TeamSlot
            key={i}
            index={i}
            character={character}
            onAdd={() => onAddSlot(i)}
            onRemove={() => onRemoveSlot(i)}
          />
        ))}
      </div>

      <div className="flex justify-center">
        <button
          onClick={onCalculate}
          disabled={count === 0}
          className="rounded-full bg-sky-500 px-8 py-2.5 text-sm font-semibold text-slate-900 shadow-lg transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Calculate
        </button>
      </div>
    </div>
  );
}
