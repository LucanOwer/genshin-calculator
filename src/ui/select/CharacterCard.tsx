import { useState } from "react";
import type { CharacterSummary } from "@data/roster";
import { portraitUrl } from "@data/portraits";
import { ELEMENT_STYLES } from "../theme/elements";

interface CharacterCardProps {
  character: CharacterSummary;
  /** This card is the current pick awaiting confirmation. */
  highlighted?: boolean;
  /** Greyed out because another card is the current pick. */
  dimmed?: boolean;
  /** Already on the team: shown greyed with an "Added" tag, not pickable. */
  added?: boolean;
  onClick?: () => void;
}

/** First letters of up to two words, eg "Hu Tao" -> "HT". Placeholder art. */
function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

/**
 * One character icon in the select grid. No card chrome: the portrait sits on
 * the page background so it reads as just an icon. Element colour shows as a
 * soft glow on hover / when picked, not a box.
 */
export function CharacterCard({
  character,
  highlighted,
  dimmed,
  added,
  onClick,
}: CharacterCardProps) {
  const element = ELEMENT_STYLES[character.element];
  const [hasImage, setHasImage] = useState(true);

  const interactive = !added && !dimmed;

  return (
    <div
      onClick={interactive ? onClick : undefined}
      className={`group flex flex-col items-center gap-1.5 rounded-xl p-1 transition
        ${dimmed ? "pointer-events-none grayscale opacity-40" : ""}
        ${added ? "grayscale" : ""}
        ${interactive ? "cursor-pointer" : "cursor-default"}`}
    >
      <div className="relative flex aspect-square w-full items-center justify-center">
        {/* soft element glow, behind the icon, on hover or when picked */}
        <div
          className={`absolute inset-2 rounded-full blur-xl transition-opacity duration-200
            ${highlighted ? "opacity-40" : "opacity-0 group-hover:opacity-20"}`}
          style={{ backgroundColor: element.color }}
        />

        {hasImage ? (
          <img
            src={portraitUrl(character.id)}
            alt={character.name}
            loading="lazy"
            onError={() => setHasImage(false)}
            className={`relative h-full w-full object-contain transition duration-200
              ${highlighted ? "scale-105" : "group-hover:scale-105"}`}
          />
        ) : (
          <div
            className="relative flex h-[78%] w-[78%] items-center justify-center rounded-full text-2xl font-semibold"
            style={{ backgroundColor: element.soft, color: element.color }}
          >
            {initials(character.name)}
          </div>
        )}

        {/* already-added tag */}
        {added && (
          <span className="absolute rounded-full bg-slate-200/90 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-900">
            Added
          </span>
        )}
      </div>

      <span
        className={`w-full truncate rounded-md bg-slate-900/70 px-2 py-1 text-center text-xs font-medium transition
          ${highlighted ? "text-sky-300" : "text-slate-300 group-hover:text-slate-100"}`}
      >
        {character.name}
      </span>
    </div>
  );
}
