# Raw portrait sources

Drop your original (large) portrait/emote images here, named by character id,
eg `cyno.png`, `hu-tao.jpg`. Any size or format works
(png, jpg, jpeg, webp, gif, avif).

Then run:

```bash
npm run portraits
```

This resizes them to 256px and converts to WebP, writing the optimized files to
`public/portraits/<id>.webp` (which is what the app actually loads).

Raw files in this folder are git-ignored (they can be large); only the optimized
output in public/portraits/ is committed.
