# Character portraits

Drop a square image (cute emote, chibi, your own art) here, named by the
character's `id`, and it appears on that character's card automatically. Missing
files fall back to an initials placeholder, so you can fill these in any order.

- Format: WebP (transparent background works well). To use another type, change
  `PORTRAIT_EXT` in `src/data/portraits.ts`.
- Recommended size: square, eg 256x256 or 512x512.
- File name must exactly match the `id` in `src/data/roster.json`.

## Recommended workflow

Drop raw (large) images into `portraits-src/` named by id, then run:

```
npm run portraits
```

This resizes and converts them to optimized `.webp` here automatically.

## Where the ids come from

The full id list is `src/data/roster.json`, generated from genshin-db via
`npm run roster`. The id is a kebab-case slug of the official name, eg:

```
hu-tao            raiden-shogun       kamisato-ayaka      kaedehara-kazuha
sangonomiya-kokomi  arataki-itto      kuki-shinobu        eula
```
