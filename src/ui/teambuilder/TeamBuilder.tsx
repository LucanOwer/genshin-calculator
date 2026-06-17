import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { CharacterSummary } from "@data/roster";
import { CharacterSelect } from "../select/CharacterSelect";
import { TeamScreen } from "./TeamScreen";

type View = "team" | "select";

const EMPTY_TEAM: (CharacterSummary | null)[] = [null, null, null, null];

/**
 * The hub. Holds the team and swaps between the team screen and the character
 * screen, Genshin style: tap a slot, pick a character, confirm, return. Repeat
 * for each slot.
 */
export function TeamBuilder() {
  const [team, setTeam] = useState<(CharacterSummary | null)[]>(EMPTY_TEAM);
  const [view, setView] = useState<View>("team");
  const [activeSlot, setActiveSlot] = useState<number | null>(null);

  const excludeIds = team.filter((c): c is CharacterSummary => Boolean(c)).map((c) => c.id);

  function openSelect(slot: number) {
    setActiveSlot(slot);
    setView("select");
  }

  function confirmPick(character: CharacterSummary) {
    setTeam((prev) => prev.map((c, i) => (i === activeSlot ? character : c)));
    setActiveSlot(null);
    setView("team");
  }

  function cancelSelect() {
    setActiveSlot(null);
    setView("team");
  }

  function removeSlot(slot: number) {
    setTeam((prev) => prev.map((c, i) => (i === slot ? null : c)));
  }

  function calculate() {
    // Wiring to the energy engine comes next; log for now.
    console.log("calculate team:", excludeIds);
  }

  return (
    <AnimatePresence mode="wait">
      {view === "team" ? (
        <motion.div
          key="team"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.2 }}
        >
          <TeamScreen
            team={team}
            onAddSlot={openSelect}
            onRemoveSlot={removeSlot}
            onCalculate={calculate}
          />
        </motion.div>
      ) : (
        <motion.div
          key="select"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.2 }}
        >
          <CharacterSelect
            excludeIds={excludeIds}
            slotNumber={activeSlot !== null ? activeSlot + 1 : undefined}
            onConfirm={confirmPick}
            onCancel={cancelSelect}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
