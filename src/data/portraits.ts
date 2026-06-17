/**
 * Drop-in portrait pipeline.
 *
 * Character art is loaded from the public folder by character id, eg
 * `public/portraits/cyno.png` is served at `/portraits/cyno.png`. Drop an image
 * named after the character id into that folder and it appears automatically.
 * Missing files fall back to a placeholder in the UI, so partial coverage is
 * fine. To use a different file type, change PORTRAIT_EXT.
 */
export const PORTRAIT_EXT = "webp";

export function portraitUrl(characterId: string): string {
  return `${import.meta.env.BASE_URL}portraits/${characterId}.${PORTRAIT_EXT}`;
}
