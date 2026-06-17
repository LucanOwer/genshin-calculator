import type { CharacterSummary } from "@data/roster";
import { portraitUrl } from "@data/portraits";
import { ELEMENT_STYLES } from "../theme/elements";

interface TeamSlotProps {
  index: number; // 0-based slot index
  character: CharacterSummary | null;
  onAdd: () => void;
  onRemove: () => void;
}

/**
 * One of the four team slots on the team screen. Empty slots invite a pick;
 * filled slots show the character with a remove control.
 */
export function TeamSlot({ index, character, onAdd, onRemove }: TeamSlotProps) {
  if (!character) {
    return (
      <button
        onClick={onAdd}
        className="flex aspect-[3/4] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-700 text-slate-500 transition hover:border-sky-500 hover:text-sky-300"
      >
        <span className="text-3xl font-light">+</span>
        <span className="text-xs uppercase tracking-wide">Slot {index + 1}</span>
      </button>
    );
  }

  const element = ELEMENT_STYLES[character.element];

  return (
    <div
      className="group relative flex aspect-[3/4] flex-col overflow-hidden rounded-2xl border border-slate-700"
      style={{ backgroundColor: element.base }}
    >
      <button
        onClick={onRemove}
        title="Remove"
        className="absolute right-2 top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900/70 text-sm text-slate-300 opacity-0 transition hover:text-rose-400 group-hover:opacity-100"
      >
        ✕
      </button>

      <div className="flex flex-1 items-center justify-center p-3">
        <img
          src={portraitUrl(character.id)}
          alt={character.name}
          className="h-full w-full object-contain"
          onError={(e) => (e.currentTarget.style.display = "none")}
        />
      </div>

      <div className="truncate bg-slate-900/70 px-2 py-1.5 text-center text-sm font-medium text-slate-100">
        {character.name}
      </div>
    </div>
  );
}
