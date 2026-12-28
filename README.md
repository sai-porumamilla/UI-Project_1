# Smart Vinyl Player

A mock-up of a smart record player for UI Project 1: a touchscreen on the front
of the turntable, plus a companion phone app that tracks the player's health,
shows your collection and listening stats, and works as a remote.

- **Live app:** <https://sai-porumamilla.github.io/UI-Project_1/>
- **Project write-up:** <https://sai-porumamilla.github.io/smart-vinyl-player/>

## Run it

The app lives in `smart-vinyl-player/` (Svelte 5 + Vite):

```sh
cd smart-vinyl-player
npm install
npm run dev     # local dev server
npm test        # logic checks
npm run build   # production build
```

Pushing to `main` deploys to GitHub Pages through
`.github/workflows/deploy.yml`.

## What's in the repo

- `smart-vinyl-player/`: the app. See `CLAUDE.md` for how it's put together.
- `interview.md`: anonymized notes from the three user interviews.
- `REQUIREMENTS.md`: the assignment.

Lyrics load at runtime from [LRCLIB](https://lrclib.net), so they need an
internet connection.

## Music credits

Both albums are by [Josh Woodward](https://www.joshwoodward.com/):

- [The Wake](https://freemusicarchive.org/music/Josh_Woodward/The_Wake_1790/),
  [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)
- [Crawford Street](https://freemusicarchive.org/music/Josh_Woodward/Crawford_Street/),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

Changes: the songs are joined into one file per album, re-encoded and split into
record sides. Crawford Street leaves out "Can't Take Our Love Away" and "Thanks
For Coming". The covers are resized.
