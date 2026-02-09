# Postera

Event poster prompt generator for AI design tools. Enter event details, choose style and platform (FB, WhatsApp, Instagram, Telegram), and copy a ready-to-use prompt with logo and branding guidance.

## Setup

```bash
npm install
```

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server (http://localhost:5173) |
| `npm run build` | Build for production (output in `dist/`) |
| `npm run preview` | Preview production build locally |
| `npm run test` | Run unit tests (Vitest) in watch mode |
| `npm run test:run` | Run unit tests once |
| `npm run test:e2e` | Run E2E tests (Playwright). Start dev server first: `npm run dev` in one terminal, then `npm run test:e2e` in another. |

## Environment variables (optional)

| Variable | Description |
|----------|-------------|
| `VITE_PLAUSIBLE_DOMAIN` | Plausible analytics domain; loads script and sends events |
| `VITE_GA_MEASUREMENT_ID` | Google Analytics 4 measurement ID; use with gtag script |

No env vars are required for the app to run. Prompts are generated in the browser; no backend is needed.

## Deploy to Netlify

1. **Connect repo** or drag-and-drop the project.
2. **Build settings** (or use the built-in `netlify.toml`):
   - Build command: `npm run build`
   - Publish directory: `dist`
3. **Optional**: Add env vars in Netlify UI (e.g. `VITE_PLAUSIBLE_DOMAIN`) for analytics.
4. After deploy, set your **live site URL** in Netlify (e.g. `https://postera.app`).

**OG image**: Add a 1200×628 image at `public/og.png` for link previews on social and in messengers.

## Project structure

| Path | Purpose |
|------|---------|
| `public/` | Static assets; `prompts/*.txt` are prompt templates fetched at runtime |
| `public/privacy.html`, `public/terms.html` | Static legal pages linked from footer |
| `src/` | React app: form, prompt generation, copy, footer |
| `src/constants.js` | Platforms and default form values |
| `src/analytics.js` | Analytics event helpers (Plausible / gtag when configured) |
| `dist/` | Build output; deploy this folder |

## Features

- Event form: name, date, time, description, poster style, platform, primary color, tone, energy
- Validation on required fields; retry if template fetch fails
- Platform-specific templates in `public/prompts/` (FB, WhatsApp, Instagram, Telegram)
- Copyable generated prompt; loading skeleton while generating
- Footer: Privacy, Terms, Contact (mailto)
- Analytics-ready: generate/copy/platform events when configured

## Tests

- **Unit** (Vitest): `src/utils/promptGenerator.test.js` — placeholder replacement and edge cases.
- **E2E** (Playwright): `e2e/happy-path.spec.js` — fill form → Generate → see result → Copy.

Run `npm run test:run` and `npm run test:e2e` before releasing.
