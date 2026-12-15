# For Miss Baghu — Birthday Editorial

A personalized, interactive birthday editorial & digital scrapbook built for **Sampada (Miss Baghu)** with React, TypeScript, Tailwind CSS, and Framer Motion.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Adding or Replacing Photographs

All photographs are stored locally in `src/assets/photos/` and wired through a single registry file: [`src/data/photos.ts`](src/data/photos.ts).

1. Place your new image (`.jpg`, `.png`, or `.webp`) inside `src/assets/photos/`.
2. Import it at the top of `src/data/photos.ts`.
3. Update `HERO_PHOTOS`, `ARTIST_PHOTO`, `PROFILE_PHOTO`, or add a new entry to `GALLERY_PHOTOS`.
