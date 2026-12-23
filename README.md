# Hospital Management System website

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
| Modules, patient journey, who it is for, problems, FAQ text | `src/config/content.ts` |
| Colours, sizes and spacing | top of `src/app/globals.css` |
| Sample screens in the product section | `src/components/Screens.tsx` |
| Sharing image | `public/share.jpg` |

FAQ answers with `confirm: true` show "[To be confirmed]" and are left out of the FAQ data for Google. Check the answer, then delete `confirm: true`.

An empty contact detail shows a placeholder such as `[Phone number]`. Run `npm run build` after any change.

## Artwork

The four supplied sheets are in `references/`. `python scripts/cut-artwork.py` cuts them into 16 objects in
`public/art/` (needs Pillow, NumPy and SciPy). Every file is a square with the object at the same visual size.

The banner photo is `references/photo-hero.png` (made with AI). `python scripts/cut-photo.py` makes the small
AVIF and WebP files in `public/photo/`. The sample screen on the phone is real text placed by `.screen` in
`src/app/globals.css`, using the phone's corners in the photo. If you change the photo, update those numbers.

## Publish

Vercel publishes the `main` branch as the live website. Other branches, such as `preview`, only get a preview link.

Only the live build is open to Google. Every other build has a `noindex` tag. To build the live version for another
host, set `VERCEL_ENV=production` before `npm run build` and upload the `out/` folder.
