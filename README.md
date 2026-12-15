# Sonal Birthday Surprise

A responsive React + TypeScript birthday experience with a secret entry, animated cake and candles, floating balloons, interactive notes, a friendship letter, wish button, confetti and a password-protected personal message.

## Run locally
```bash
npm install
npm run dev
```
Open the local URL shown by Vite.

## Secret password
The password is intentionally static and set to `shekhar` in `src/App.tsx`.

## Personalise
- Change the final message in the `unlocked-note` section in `src/App.tsx`.
- Change the sender name `Shekhar` in the same section.
- Update the friendship letter and short notes directly in `src/App.tsx`.

## Build
```bash
npm run build
```
Upload the generated `dist` folder to Netlify or Vercel to publish it.

\n## Cake cutting sequence\nBlow out the candles, then the cake-cutting section appears. Tap the cake or button to cut it. A short original instrumental melody plays and the browser temporarily speaks “This is for you, Sonal!”. Later, replace the temporary speech with your own recording in `cutTheCake` inside `src/App.tsx`.\n