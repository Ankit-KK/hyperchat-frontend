# Demo authoring

See [AI_PAGE_GUIDE.md](../../AI_PAGE_GUIDE.md) for paste-ready page structure, customization instructions, browser saving and deployment. Open `/donation-page-priview/demos` for the workshop.

# HyperChat donation experience — isolated prototype

An interactive, local-only Next.js / React / TypeScript / Tailwind prototype. This standalone Next.js app lives in `prototypes/donation-experience`. The main Vite build includes its static export at `/donation-page-priview` without sharing the main site’s CSS, router, mascot or layout.

## Existing site routes

- `/donation-page-priview` — viewer (requested spelling retained).
- `/donation-page-priview/preview` — customization workbench.
- Root `npm ci` installs the prototype through postinstall; root `npm run build` builds both apps and copies the static export to `dist`.
- The export includes flat HTML aliases for Vercel clean URLs and no-trailing-slash requests.
- Assets, fonts, sounds, iframe links and viewer links are prefixed at build time. Both routes are noindex.

## Run independently

```sh
cd prototypes/donation-experience
npm ci
npm run build
npm start
```

- Viewer: http://localhost:3000
- Developer workbench: http://localhost:3000/preview
- `npm run dev` enables development mode. In environments that block Next's HMR WebSocket, use the production preview commands above.
- `npm test` runs Playwright against the running server (Chromium path configured in `playwright.config.ts`).

## What works

- Four independent interaction drafts: Text, locally recorded Voice, HyperSound, image/GIF Media.
- Currency/amount selection, configurable minimum, amount-based character allowance and TTS eligibility.
- One reusable accessible native-dialog overlay; dialog on desktop, bottom sheet on phones. Escape/back/close return to the existing draft.
- Microphone recording (maximum 30 seconds), live waveform, playback, delete/re-record. Requires browser microphone permission and a secure context (localhost or HTTPS). Local demo tones are offered if recording is unavailable. Closing releases microphone tracks.
- Search and filters, separate sound preview and selection, one preview playing at a time.
- Local media upload/drag-drop, image/GIF preview, validation, replace/remove. Maximum 8 MB; JPEG, PNG, WebP, GIF.
- Razorpay / Stripe **simulations**, with review, processing, cancel, success and decline states. No card data is collected. No payment SDKs or live endpoints.
- Illustrative viewer reward stamps retained until refresh.
- `/preview`: all five requested palettes, avatar/background upload, creator name/tagline, opacity, radius, accent, enabled types, minimum pricing, motion, checkout outcome, desktop/mobile frames. At least one type must stay enabled.

## Boundaries

Everything is local/mock. No live APIs, analytics, payment processing, production credentials, Supabase, real stream delivery, identity verification, or actual rewards. TTS is an eligibility toggle, not a live voice service. Currency prices are illustrative, not FX conversions. Uploads and voice blobs never leave the browser and are discarded on refresh. All assets/fonts are self-hosted. Visual settings save in browser storage and apply to the viewer on the same origin. Other visitors retain their own settings; defaults for everyone are defined in code.

A later supplied screenshot informed the creator-first composition and compact console, without copying its neon palette, particle field or decorative grid. Blue FlyZ's actual avatar/background/social URLs were not provided. The clearly disclosed creator concept assets are replaceable via the workbench; they do not depict or authenticate Blue FlyZ. See `ASSET_PROVENANCE.md`.

## Architecture

- `app/page.tsx`: viewer route; `app/preview/page.tsx`: isolated workbench route.
- `components/Experience.tsx`: draft, currency, payment simulation and reward state.
- `components/Overlay.tsx`: single native modal, focus lifecycle, scroll lock and entry/exit.
- `components/VoiceRecorder.tsx`: browser recording and resource cleanup.
- `components/SoundPicker.tsx`, `MediaPicker.tsx`: independent media interactions.
- `components/PreviewStudio.tsx`: controlled same-origin iframe; no viewer-facing dev form.
- `lib/config.ts`: typed defaults, theme palettes, currencies, sounds and sanitized preview config.
- `app/globals.css`: semantic tokens, component styles, responsive layouts, motion preferences.

No backend integration is implied. Do not add credentials here. The repository-level Vercel project serves the static prototype alongside the existing site. No separate Next.js project is required. No backend integration is configured.
