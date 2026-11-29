# Partner Program — local review handoff

Built 29 November 2026. Route: **`/partner-program`**. Find it in the shared footer
under **Get in touch → Partner program**. No backend, DEV/production server,
external form service, payment flow or private dashboard was accessed or added.
The brief required separate publishing approval. The owner authorized pushing
these changes to GitHub on 29 November 2026. Hosting deployment status must be
verified separately; application submission remains disabled.

## Preview

```sh
npm ci
npm run dev
# Open the printed localhost address, then /partner-program.
```

Production preview: `npm run build && npm run preview` (normally
`http://localhost:4173/partner-program`). This repository is React/TypeScript/Vite,
not Next.js. It already has Tailwind 4 and shadcn-compatible `src/components/ui`
paths. No framework migration or dependency installation was needed.

## Implementation

- `src/pages/PartnerProgramPage.tsx` and `.css`: complete responsive landing page,
  target organizations, product capabilities, planned partner benefits, commission
  explanation, nine FAQs, application introduction and final CTA.
- `src/components/ui/animated-beam-integration.tsx`: adapted from the supplied
  animated beam component. Measured SVG endpoints connect an agency, the existing
  HC asset and anonymous creator nodes. Solid copper pulses replace gradients,
  blur and third-party integration logos. The diagram is explicitly illustrative,
  not evidence of actual affiliations. Pauses offscreen, when hidden, by user
  control, and for reduced motion.
- `src/components/ui/how-it-works.tsx`: adapted from the supplied pinned-card
  process. Four ordered stages, HyperChat typography and warm surfaces, restrained
  rotations and one-time connector drawing. Mobile becomes a readable ordered
  stack. No repeating background/grid effect or added animation dependency.
- `src/components/partners/PartnerApplication.tsx`: labeled fields, fieldsets,
  client-side validation, associated inline errors, first-invalid-field focus and
  live feedback. “Check details locally” validates; it never submits, stores or
  sends an application. The real submission button and terms checkbox are disabled.
- `src/components/partners/PartnerEcosystem.tsx`: hidden unless supplied a valid
  nonnegative integer `activeApprovedAgencies` and parseable `verifiedAt`.
  A verified zero is allowed; missing data must not be converted into zero.
  This is a proposed UI input shape, not an existing API contract. No public directory.
- `src/components/partners/usePartnerReducedMotion.ts`: live preference updates
  shared by the new animated components, including listener cleanup.
- `src/App.tsx`: lazy route. `src/data/seo.json` and `seo-content.json`: title,
  description, existing approved social image and no-JavaScript summary. The route
  has its own `noindex: true` until launch, independent of global launch settings.
- `src/components/ui/pushpin-tear-footer.tsx`: one discoverability link. Existing
  footer characters, physics, links and navigation layout are preserved.

Styles are scoped to the new page; no global palette/font changes. Existing
navigation and footer are supplied by the shared App shell. Partner-specific
content lives on this separate page, not on the homepage.

## Program truth and launch dependencies

The entire program is presented as a preview. Partner dashboards, invitations,
earnings tracking and invoice management are planned. Applications are not open.
Only new creators may be invited, and HyperChat reviews each partner and creator.
International agencies may apply when applications open; payment availability is
country-specific. No partner count, logos, earnings testimonials or commission
rate has been invented.

Commissions come from HyperChat's existing share, never an extra creator charge;
the total creator deduction must not exceed 11%. Partner rates and invoice
thresholds are individually determined. Payments require eligible balances,
invoices, verification and manual approval. Nothing implies automatic payouts.

Before launch the owner must approve:

1. Program availability and application opening date.
2. Actual Partner Program terms and acceptance/consent wording. Creator Terms are
   not silently reused as partner terms; the preview checkbox cannot be accepted.
3. Approved application endpoint, payload, data handling, server validation,
   anti-abuse controls and genuine submission/error states. No endpoint was found
   in this frontend, and no backend/server was contacted to discover one.
4. A verified active-agency aggregate and its freshness contract, if displayed.
5. Country/payment availability and individual agreement/invoice workflow.
6. Publishing and whether to remove the route-level noindex at launch.

The local validation status is deliberately not an application success state.
No fake network-loading state is shown because there is no network submission.
Future asynchronous work needs pending, failure, retry and receipt states backed
by real acknowledgements. Do not enable submission by simply removing `disabled`.

## Verification

```sh
npm run build
npx playwright test tests/partner-program.spec.ts tests/footer.spec.ts
node --test scripts/seo-build.test.mjs
npx playwright test tests/seo.spec.ts --project=desktop
```

If the environment sets a network proxy, bypass it for localhost using
`NO_PROXY=localhost,127.0.0.1 no_proxy=localhost,127.0.0.1` before Playwright.
The production test server uses port 5174. There is no lint script in this repo.

The partner tests cover desktop/tablet/mobile layout, serious/critical automated
accessibility findings, FAQ keyboard operation, local validation, no write
requests/browser storage, disabled submission, hidden/unavailable metrics,
animation pause/offscreen/reduced-motion behavior and preview metadata. Screenshots
are generated under ignored `test-results/partner-*.png`. Existing footer tests
check its accessibility, links and pin behavior. Local results: production build passed; 24 partner/footer browser checks,
7 SEO build checks and 5 desktop SEO browser checks passed. The existing lazy
footer Three.js chunk still triggers Vite’s size advisory; this page adds no new
dependencies or eager WebGL.

Stable review screenshots for this workspace are in
`/tmp/hyperchat-partner-review/` (temporary artifacts, not shipped assets). Real phones, manual screen-reader use, deployment and real backend
submission remain outside this local verification.

## Review outcome

Independent visual review: ready for local review, with no material blockers.
The optional tablet placeholder truncation was addressed by shortening it to
“Select type”; its persistent label remains “Organization type”. The handoff
was checked against the source by the implementing agent after the separate
documentation reviewer was unavailable. This page extends the existing visual
system; no global tokens, fonts or design conventions were replaced.

## Finishing pass — 29 November 2026

Refined hero spacing/type, network node contrast and agency/hub distinction,
process-card readability, FAQ hover/focus treatment and form field states. Added
section shortcuts with header-safe anchor offsets; the long application/FAQ
introductions stay visible on wide screens. Tablet form columns now have more
space; mobile controls retain readable type and touch targets. Corrected fields
clear their errors immediately, without prematurely validating untouched fields.
Original content, palette, backend boundaries and disabled submission remain.
Validation: production build and 15 partner-page tests across desktop/tablet/mobile,
including section navigation, accessibility, local form checking and motion states.

## Hero network sequence

The hero now highlights the agency, sends one copper pulse to HyperChat, then
connects the three illustrated creators in sequence. Completed connections hold
briefly before replay. A single cleaned-up timer coordinates node highlights
and pulses. Pausing, leaving the viewport, hiding the tab or enabling reduced
motion stops the sequence; resuming starts again at the agency. The graphic
remains explicitly illustrative, not a live affiliation or approval status.
