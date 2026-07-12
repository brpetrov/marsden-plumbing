# Marsden & Son — Plumbing & Heating (Demo 1)

## Identity
- **Business:** Marsden & Son Plumbing & Heating (fictional demo)
- **Type:** Trade business (plumber/heating engineer)
- **The site's ONE job:** make the phone ring. Every decision defers to that.
- **Quality bar:** Lighthouse mobile 95+ across the board; instant load on 4G; zero layout shift.
- **This is also the template.** Demos 2–3 are created by copying this project and reskinning.

## Stack
- **Astro 5** (static output) + **Tailwind CSS 4** (via `@tailwindcss/vite`)
- Fonts self-hosted via **Fontsource** (Figtree body, Fraunces display)
- Icons: inline SVG in `src/components/Icon.astro` (no dependency)
- Forms: **Web3Forms** (replace `web3formsKey` in `src/data/site.ts`)
- Maps: Google Maps **embed iframe** (no API key)

## Design tokens (this site)
- **Palette:** trustworthy navy (`brand-*`) + warm amber accent (`accent-*`)
- **Fonts:** Figtree (sans, body) + Fraunces (display, headings)
- **Mood:** solid and reassuring, not trendy
- All tokens live in `src/styles/global.css` under `@theme`. **Reskin = edit that one file + the font imports.**

## Section order (single page)
- [x] Sticky header (logo left, phone button right, always visible)
- [x] Hero (headline, subline, Call Now + Get a quote)
- [x] Trust strip (Gas Safe, 15+ years, insured, no call-out charge)
- [x] Services grid (6)
- [x] How it works (3 steps)
- [x] Reviews (3)
- [x] Service area (town list + map embed)
- [x] Contact (big phone CTA + Web3Forms form + WhatsApp line)
- [x] Footer (hours, Gas Safe reg, privacy link, demonstration line)
- [x] Privacy policy page (`/privacy`)

## Content rules
- All copy, prices, reviews, hours live in `src/data/*.ts` — never hard-coded in components.
- Fictional details stay internally consistent (est. 2009, father-and-son, Batley & Dewsbury).
- Phone numbers use Ofcom's reserved-for-fiction ranges; every phone number is a `tel:` link.
- Footer always carries the "demonstration website" line.
- Photos: site looks finished without them; shot list in `public/images/README.md`.

## Commands
- `npm run dev` — dev server
- `npm run build` — **must pass before any section is called done**
- `npm run preview` — preview the built site

## Working rules (from plan §9.3)
1. Work incrementally, one section per session; smallest working version first.
2. Before coding a section, restate its spec in a line or two and state assumptions, then proceed.
3. Match existing patterns (tokens, component conventions, data shapes). No new dependencies without asking.
4. Every session ends green: `npm run build` passes, renders correctly at mobile viewport, checklist updated.
5. Content discipline: copy/prices/hours/reviews in data files; alt text on every image; `tel:` on every phone; demonstration line stays.
6. Performance is a feature: no layout shift, explicit image dimensions, no client-side JS unless an embed requires it.
7. When there's a trade-off, present the best option and why, then implement it.
8. Never touch the other demo folders; don't refactor approved sections unasked.
9. Mock secrets, never invent them: placeholder key/link + tell the human what to provide.
10. Respect the perfectionism budget: flag when a section is "professional on a phone" and move on.

## Do-nots
- No CMS, no client-side framework hydration unless an embed requires it.
- No new dependencies without asking.
- Never touch the `fade-room/` or `copper-kettle/` folders from here.
