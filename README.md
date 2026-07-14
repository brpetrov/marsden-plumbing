# Marsden & Son — Plumbing & Heating

**Live site:** [brpetrov.github.io/marsden-plumbing](https://brpetrov.github.io/marsden-plumbing/)

A call-first website for a (fictional) family plumbing & heating firm — built as a
portfolio demonstration of a fast, conversion-focused site for a local trade business.
Every design decision serves one job: **making the phone ring**.

## Highlights

- Sticky header with an always-visible `tel:` call button
- Trust strip (Gas Safe, experience, insurance), plain-English services grid
- "How it works" section that answers the "will they mess me about?" worry
- Service-area map (Google Maps embed, no API key) and a Web3Forms callback form
- `LocalBusiness` JSON-LD, OpenGraph tags, templated privacy policy
- Static output, zero client-side framework JS — built for instant load on 4G

## Stack

**Astro 5** · **Tailwind CSS 4** · self-hosted fonts (Fontsource) · inline SVG icons.
No backend, no CMS — all content lives in typed data files under `src/data/`.

## Development

```bash
npm install
npm run dev       # local dev server
npm run build     # production build
npm run preview   # preview the built site
```

Deployed to GitHub Pages via GitHub Actions on every push to `main`.

---

*This is a demonstration website; Marsden & Son is a fictional business.*
