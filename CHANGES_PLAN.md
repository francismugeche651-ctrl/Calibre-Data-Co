# Repositioning plan: Start / Go Digital / Scale

Branch: `claude/youthful-volta-luzmba`. Nothing is deployed.

## Routes

| Route | Action | Notes |
|---|---|---|
| `/` | Rewrite | New hero, 3 path cards, Check → Foundation → Scale, proof placeholder, founder note, final CTA |
| `/start` | **Create** | Starter Kit form, Start Workshop + Starter Setup pricing |
| `/go-digital` | **Create** | Digital check (scheduler), Digital Foundations Package pricing |
| `/scale` | **Create** | Hub with two tabs (online store, lead generation), all Scale pricing, credit rule |
| `/scale/ecommerce` | **Create** (replaces `/ecommerce`) | Existing e-commerce content, re-priced from config |
| `/scale/lead-generation` | **Create** (replaces `/lead-generation`) | Existing lead-gen content, re-priced from config |
| `/how-we-work` | Rewrite | Check → Foundation → Scale across the three paths |
| `/results` | Rewrite | "Pilot results coming soon" until `src/content/results.js` has real entries |
| `/free-tools` | **Create** | Starter Kit, digital check, mini-audit, break-even ROAS calculator |
| `/about` | Rewrite | New audience; founder story stays a placeholder |
| `/insights`, `/insights/:slug` | Keep | Layout/CTA only; article text untouched, related links point at new URLs |
| `/book` | Keep embed, new URL | Was `/book-a-call`. Adds path selector + path in scheduler data |
| `/contact` | **Create** | The brief says "keep" but the page did not exist. Simple contact page |
| `/free-mini-audit` | Keep | Not in the target list. Kept because it is the Scale CTA target; form reworked |
| `/privacy`, `/terms` | Keep | |

## Redirects (301, `netlify.toml`, plus client-side fallback for dev/preview)

- `/ecommerce` → `/scale/ecommerce`
- `/lead-gen` → `/scale/lead-generation` (the path the brief names)
- `/lead-generation` → `/scale/lead-generation` (the path the old site actually used)
- `/book-a-call` → `/book`

## Pricing

`src/config/pricing.json` holds every price with KES and USD written out, marked `proposed`.
A currency context + toggle (KES default) drives every pricing section. Pages read from it only.

## Tracking

- `src/lib/path.js` resolves the path (start / go_digital / scale) from URL, `?path=` or the last path visited.
- Conversions: `start_kit_signup`, `digital_check_booked`, `mini_audit_requested`, `call_booked`, each with `path`.
- All other events (`cta_click`, `virtual_page_view`, ...) also carry `path`.
- Forms carry hidden `path`, `utm_source`, `utm_medium`, `utm_campaign` inputs. Netlify detection form updated.
- Consent Mode v2 banner kept; optional categories now default to off.

## Order of work (build after each step)

1. Config: pricing.json, site.js, seo.js, navigation, path lib, analytics
2. Shared components: currency toggle, pricing section, one-CTA `FinalCta`, forms
3. Pages: home, start, go-digital, scale (+2 subpages), how-we-work, results, free-tools, about, insights, book, contact
4. Redirects, SEO, docs (`TRACKING.md`, `CLAUDE.md`, `.env.example`)
5. Test: 375px and 360px widths, forms, links, redirects, console, dataLayer events
