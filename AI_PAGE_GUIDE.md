# Paste new designs, customize them, and host them

## Start here

All paths below are relative to this GitHub repository. The page workshop is already connected to the existing Vercel build. You do not need a new Vercel project, server, database, or payment provider for each demo.

Public routes on your existing domain:

- `/donation-page-priview/demos` — list of registered demos
- `/donation-page-priview/demos/starter` — editable starter page
- `/donation-page-priview/demos/starter/preview` — its customization panel
- `/donation-page-priview` — existing donation prototype
- `/donation-page-priview/preview` — donation customization panel

The `priview` spelling is intentional: it preserves the route you requested. These are publicly accessible, not password-protected. They remain marked **noindex**; public access does not mean listing them in search or the main navigation.

## Which files do I paste into?

For a quick experiment, edit these files under `prototypes/donation-experience/demos/starter/`:

| File | Paste or change |
| --- | --- |
| `Page.tsx` | React page layout, text, buttons and local interactions. Keep the default export and `settings` prop. |
| `styles.css` | Page styling. Keep selectors scoped under a unique root class. |
| `config.ts` | Default customization values and the `validate()` function. |
| `Controls.tsx` | Controls displayed in the separate customization panel. |

A page is a **React TypeScript component**, not a complete HTML document. Do not paste `<!DOCTYPE html>`, `<html>`, `<head>`, `<body>`, CDN scripts, or a second React root into `Page.tsx`. Ask the AI to convert those into JSX, CSS and imports first.

For redesigning the existing donation page, edit `prototypes/donation-experience/components/Experience.tsx`, `app/globals.css`, `lib/config.ts` and `components/PreviewStudio.tsx`. Shared donation overlays are in `components/Overlay.tsx`, `VoiceRecorder.tsx`, `SoundPicker.tsx` and `MediaPicker.tsx`.

For the main marketing site, the existing route switch is `src/App.tsx`, page implementations are in `src/pages/`, and shared sections are in `src/components/`. Demo experiments should stay in the workshop until you explicitly decide to integrate them into that site.

## Add another demo without replacing the starter

1. Copy the entire `prototypes/donation-experience/demos/starter/` folder to `prototypes/donation-experience/demos/my-page/`.
2. Paste the AI's page into `my-page/Page.tsx` and styles into `my-page/styles.css`. Rename the CSS prefix from `.demo-starter` to `.demo-my-page` in both files. Leave workshop-wide CSS alone.
3. Edit `my-page/config.ts` and `my-page/Controls.tsx` if you want different customization options.
4. Register the folder in `prototypes/donation-experience/demos/registry.ts`:

```tsx
import MyPage from './my-page/Page';
import MyControls from './my-page/Controls';
import { defaults as myDefaults, validate as validateMyPage } from './my-page/config';

// Add this entry INSIDE the existing demos object; keep the starter entry.
'my-page': {
  title: 'My new page',
  version: 1,
  defaults: myDefaults,
  validate: validateMyPage,
  Page: MyPage,
  Controls: MyControls,
},
```

Use a unique lowercase slug containing only letters, digits and hyphens, such as `creator-profile` or `rewards-demo`. The registry generates the viewer and customization routes automatically at build time. You do **not** need to edit `src/App.tsx`, Vercel rewrites, or the export script for every new demo.

The new routes will be:

- `/donation-page-priview/demos/my-page`
- `/donation-page-priview/demos/my-page/preview`

## Add a customization setting

Settings can be strings, numbers or booleans. Example: an editable button label.

1. Add `buttonLabel: 'Try it'` to `defaults` in the demo's `config.ts`.
2. Include it in `validate()` so old/corrupt saved settings have a safe fallback:

```tsx
buttonLabel: typeof v.buttonLabel === 'string'
  ? v.buttonLabel.slice(0, 60)
  : defaults.buttonLabel,
```

3. Read it in `Page.tsx`: `<button>{String(settings.buttonLabel)}</button>`.
4. Add its control to `Controls.tsx`:

```tsx
<label>
  Button label
  <input
    value={String(settings.buttonLabel)}
    maxLength={60}
    onChange={event => update('buttonLabel', event.target.value)}
  />
</label>
```

`DemoHost.tsx` handles preview framing, local saving, cross-tab/iframe updates, desktop/mobile previews and reset. The controls should call `update()`; they should not implement their own storage or iframe messaging.

## How browser saving works

- Each demo has its own key: `hyperchat:demo:<slug>:v<version>`.
- Donation preview settings use `hyperchat:donation-preview:v1`.
- Settings survive refreshes and appear in the viewer on the **same browser and origin**. Normal and private browsing, different devices, and different Vercel domains do not share settings.
- Sending somebody the page URL does not send your settings. They see the committed defaults (or their own locally saved settings).
- To make a look the default for everyone, put its values in `config.ts`, commit and push.
- Editing defaults will not override settings already saved in your browser. Use “Reset this demo”, or increment its registry `version` when intentionally retiring the old saved schema.
- Blocked/full storage shows a notice and leaves controls usable for the current visit. Large uploaded donation background/avatar files can exceed storage quota; use optimized local assets for lasting defaults.
- Viewer messages, recordings, uploaded interaction media, payment state and rewards are **not** persisted. Never put credentials or sensitive data in configuration.

## Images, fonts and dependencies

Put local assets in `prototypes/donation-experience/public/assets/my-page/`. Reference them through the existing path helper:

```tsx
import { assetPath } from '@/lib/paths';
<img src={assetPath('/assets/my-page/cover.webp')} alt="Describe the image" />
```

Do not hard-code `/assets/...` or external image hotlinks. `assetPath()` supports both standalone local development and the nested deployed route. For links to demos, use `basePath` from the same module. Imports beginning with `@/` refer to the **prototype folder**, not the main site's `src/`.

Use installed React, Lucide icons, Tailwind and fonts where possible. If the AI needs another dependency, add it in `prototypes/donation-experience/package.json` and update that folder's lockfile with `npm install --prefix prototypes/donation-experience <package>` from the repository root. Do not silently add it to the main site instead.

## Test and host

From the repository root:

```sh
npm ci
npm run build
npm run preview
```

Vite prints its preview address (normally `http://localhost:4173`). Open the full demo route there. To work only on the Next.js prototype, run `npm --prefix prototypes/donation-experience run dev`; its local routes omit `/donation-page-priview`, e.g. `http://localhost:3000/demos/my-page`.

For deployment, commit your changed files and registry entry, then push to the branch used by your existing Vercel test project. Wait for **that commit's** deployment to become Ready. A repository push alone does not mean the latest page is live. Do not change the Vercel root directory or framework from the existing Vite configuration.

Root `npm ci` installs prototype dependencies through postinstall. Root `npm run build` exports Next.js under the nested base path and `scripts/copy-donation-preview.mjs` copies it into `dist`, including no-trailing-slash HTML aliases for every registered demo. The existing Vercel project serves all of it together.

Keep production/backend code untouched. Demo code must use local mock data; no payment credentials or live APIs.

## Prompt to give another AI

> Read AI_PAGE_GUIDE.md first. Build a new HyperChat frontend demo named `<slug>` inside `prototypes/donation-experience/demos/<slug>/` using the starter's Page.tsx, Controls.tsx, config.ts and styles.css structure. Supply complete paste-ready files and the exact registry.ts additions. Preserve the `settings` prop and add customization controls with defaults and validation for every configurable value. Use the shared browser persistence/preview host; do not create a second storage implementation. Scope CSS under a unique demo class, use assetPath() for local assets, and keep all behavior mocked/client-side. Do not edit the main marketing page, backend, deployment configuration, or existing demos. Include keyboard/mobile states and reduced-motion support. List any new dependency and asset files explicitly.

## Quick troubleshooting

- **404 after adding a folder:** register its slug, rebuild, and check the deployed commit.
- **404 without a trailing slash:** use the root build pipeline; do not upload the raw Next output yourself.
- **Old colours/text after edits:** reset browser settings or deliberately bump the demo's version.
- **Images missing only online:** replace hard-coded asset URLs with `assetPath()`.
- **Customizer changes nothing:** ensure `Page.tsx` reads `settings`, the control calls `update()`, and `validate()` returns that field.
- **Unexpected changes to other pages:** replace global CSS selectors with your demo's root-class prefix.
