# Photo shot list — Marsden & Son

The site is designed to look finished without photos (gradient hero, solid section
backgrounds). Adding real photos makes it stronger. Pull from Unsplash/Pexels and
verify each licence. Keep a consistent, real-work style — no stocky handshake shots.

| Slot | Where | Shot | Orientation |
|------|-------|------|-------------|
| `hero.jpg` | Hero background | Engineer working on a domestic boiler / under a sink, natural light | Landscape, ~1920×1280 |
| `van.jpg` | (optional) About / trust area | A clean sign-written work van | Landscape |
| `work-1.jpg` … | (optional) gallery if added later | Finished bathroom, new radiator, tidy pipework | Mixed |

To use the hero photo: drop `hero.jpg` in this folder and add a covering
`<img>`/background layer inside `src/components/Hero.astro` behind the gradient
(there's a comment marking the spot). Keep the dark overlay for text contrast.
