# Hospital Platform website

A static display website. No backend, no database, no login.

## Open it

```
npm install
npm run build
npm start
```

Then open http://localhost:3000. While editing, use `npm run dev` instead.

## Change details

| What | Where |
| --- | --- |
| Brand name, phone, WhatsApp, email, web address | `src/config/site.ts` |
| Features, steps, benefits, problems, FAQ text | `src/config/content.ts` |
| Colours | top of `src/app/globals.css` |
| Sharing image | `public/share.jpg` |

An empty contact detail shows a placeholder such as `[Phone number]`. Run `npm run build` after any change.

## Artwork

The supplied sheets are in `references/`. `python scripts/cut-artwork.py` cuts them into `public/art/`
(needs Pillow, NumPy and SciPy).

## Publish

Upload the contents of the `out/` folder to any static host. Nothing has been published yet.
