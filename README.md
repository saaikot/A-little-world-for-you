# A Little World Made for You — Emi's birthday experience

A responsive React + Vite + TypeScript birthday story site with GSAP/ScrollTrigger motion, a photo lightbox, interactive appreciation cards, an expandable letter, a wish interaction, responsive navigation, reduced-motion support, and optional music controls.

## Add the photographs

Create/keep this folder: `public/images/`

Place all 88 supplied photographs there using these exact names:

- `emi-01.webp` through `emi-88.webp`
- `emi-84.webp` is the featured hero portrait and is also used in the editorial collage.

The app uses these paths directly; it does not rename, synthesize, or substitute photos. If your originals are JPG/PNG, either convert them to WebP using the same basename or update the image extensions in `src/data/memories.ts` and the explicit collage paths in `src/App.tsx`.

## Add music (optional)

Put a licensed audio file at `public/audio/your-song.mp3`, or change `music` in `src/data/birthday.ts`. Playback is never forced; the visitor starts it manually.

## Personalise

- `src/data/birthday.ts`: recipient, date, hero image, music and closing wish.
- `src/data/memories.ts`: photo collection and the four memory timeline entries.
- `src/data/messages.ts`: appreciation cards and the full personal letter.

The story is written as a warm, respectful friendship message and avoids implying a romantic relationship.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Notes

All 88 supplied photo files are included in `public/images/` as `emi-01.webp` through `emi-88.webp`. The featured hero portrait is `emi-84.webp`. The 88th source file was JPEG-encoded despite its `.webp` filename, so it has been converted to a valid WebP file while retaining the requested filename.
