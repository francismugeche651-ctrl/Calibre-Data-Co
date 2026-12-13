# Calibre Data Co website: notes for Claude

Marketing site for a consultancy that helps businesses start, go digital and scale with technology (three paths: Start, Go Digital, Scale). React 19 + Vite + Tailwind v4 + React Router, deployed on Netlify.

## Where things live
- **Copy:** `src/content/*.js`. Prefer editing content files over JSX when changing text.
- **Settings and env:** `src/config/site.js` (reads `VITE_*` vars), SEO in `src/config/seo.js`, nav in `src/config/navigation.js`.
- **Design tokens:** `@theme` block at the top of `src/index.css` (ink / paper / signal / caution colours, Geist fonts).
- **Prices:** only in `src/config/pricing.json` (KES and USD, marked proposed). Never type a price into a page; use `src/lib/pricing.js`.
- **Paths:** `src/lib/path.js`. Every event carries `path` (start / go_digital / scale).
- **Tracking:** `src/lib/analytics.js` (dataLayer events, conversion de-duplication), `consent.js`, `attribution.js`. Guide in `docs/TRACKING.md`.

## Rules
- Never invent testimonials, case studies, statistics, client names or certifications. Use `[PLACEHOLDER: …]` for missing facts. Case studies go in `src/content/results.js` only when real.
- Every important page ends with `<FinalCta path="start|go_digital|scale|general" location="…" />`: ONE call to action matching the page's path (Starter Kit, digital check, mini-audit, or Book a call).
- Buttons that matter use `Button`/`BookCallButton`/`MiniAuditButton` with a `trackLocation` so clicks are tracked. Conversions (`start_kit_signup`, `digital_check_booked`, `mini_audit_requested`, `call_booked`) use `trackConversion(event, uniqueId, { path })` only on confirmed success.
- New page: add the route in `src/App.jsx`, an entry in `src/config/seo.js` (title + description), and nav/footer links if needed. `scripts/postbuild.mjs` picks up SEO entries automatically.
- New field on the mini-audit or Starter Kit form: also add it to the matching hidden Netlify form in `index.html`.
- `src/config/seo.js` and `src/content/insights.js` must stay plain JS (no JSX or imports), because Node reads them at build time.
- Voice: precise, plain-spoken, confident. Explain jargon in one line. No AI hype.
- Keep it light: mobile-first, no heavy images or video; test at 390px width.

## Commands
`npm run dev` · `npm run build` (includes postbuild) · `npm run preview`
