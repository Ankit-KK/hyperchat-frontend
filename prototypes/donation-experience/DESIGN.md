# Donation prototype design

Mode: Operate, with a creator-led editorial first impression.

Desktop composition: a cinematic creator photograph and large “Make it a moment.” typography on the left; one compact composer on the right. The creator identity anchors the image. Mobile stacks a shorter creator stage over the composer. No nested card grid or animated backdrop.

Default semantic tokens: background #111310, surface #1D211C, accent #C5F467, text #F0F2E9, muted source #777F70. Muted body text mixes the supplied muted source with foreground to keep small text readable. Accent-button ink is computed as black or white by relative luminance. Additional palette definitions are in lib/config.ts. Main surfaces are solid; opacity controls only affect local form surfaces, not gradient backdrops.

Type: self-hosted Space Grotesk for display and headings, self-hosted Inter Variable for form and utility text. Large title at 56–96px, compact hierarchy with restrained corner radius (default16px, controls scaled proportionally).

Motion: one focused overlay transition (260ms desktop dialog / phone sheet); tactile control feedback. No ambient particles or perpetual background animation. Reduced motion overrides animation/transition duration; developer setting exposes off/subtle/full.

Signature interaction: compose on the page; explore a single purpose-specific sheet; close to exactly the same draft. Payment provider, review and status share one overlay, never stacked dialogs. Native dialog supplies modal semantics, supplemented by an explicit Tab/Shift+Tab loop. Opener focus is restored on cleanup.

Visual evidence: tests capture desktop/mobile viewer and sound overlay. Technical checks cover state preservation, native focus behavior, failed and cancelled payments, upload validation, preview config, and accessibility.
