# Kavita Patidar — Numerology & Vastu

A single-page website for Kavita Patidar: numerology consultations, Vedic Vastu, a root & destiny number calculator, fees and booking through WhatsApp. The page was redesigned from scratch with its own look, copy and 3D models.

## Run it

Open `index.html` directly in a browser, or serve the folder locally:

```powershell
# from D:\projects\KavitaPatidar
python -m http.server 8765
# then open http://127.0.0.1:8765/
```

No build step is needed. The page loads Google Fonts (Fraunces, Manrope) from the web; everything else is local.

## Design

- **Palette:** warm sand paper, peacock teal and marigold, with deep teal for the Vastu section and footer.
- **Type:** Fraunces (display serif) for headings, Manrope for body text and small labels.
- **Brand mark:** an orbit-and-sun icon drawn in SVG, with the wordmark "Kavita Patidar · Numerology & Vastu".
- **Browser icon:** Kavita's own portrait (cropped square) is used as the tab icon, phone home-screen icon and shortcut icon.
- **Hero 3D — Navagraha orrery** (`#orrery`): an interactive three.js model with the Sun (number 1) and eight planets (numbers 2–9) on tilted orbits, number labels, orbit lines, a ring for Saturn and a glowing selection halo. Drag to turn the sky, tap a planet or its number to read its meaning. Entering a birth date highlights the root and destiny planets.
- **Vastu 3D — Disha Chakra** (`#vastuChart`): a nine-zone direction wheel with eight teal wedges around a central hub, a brass rim and a north arrow. Drag to turn the wheel, tap a wedge or the hub to update the zone panel.
- Both 3D models fall back gracefully: the orrery switches to a 2D canvas drawing if WebGL is unavailable or the device struggles, and the Vastu section hides the stage if WebGL is missing.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page markup (nav, hero with orrery, why, numerology tabs, Vastu wheel, how it works, fees, about, reviews, footer, WhatsApp sheet) |
| `styles.css` | All styles for the sand/teal/marigold theme |
| `script.js` | Site content/config at the top, then tabs, fees, reviews, root/destiny calculator, the planet orrery and the Vastu wheel |
| `vendor/three.min.js` | three.js r128 (MIT), used for the two 3D models |
| `assets/kavita-portrait.jpg` | Portrait shown in the About section |
| `assets/favicon-32.png`, `favicon-192.png`, `favicon-512.png`, `apple-touch-icon.png` | Browser tab and home-screen icons: a square crop of Kavita's portrait |

## What to edit

Everything editable lives in the config block at the top of `script.js`:

- `PHONE` — WhatsApp / call number (currently `919826773359`, shown as `+91 98267 73359`).
- `ADDRESS` / `MAP` — leave empty to show the "Consultations by appointment" card in Fees; fill both to show a street address and "Get directions" link instead. The address also appears in the footer.
- `FEES` — service names, notes and optional prices. An empty price shows "Ask on WhatsApp".
- `REVIEWS_URL` — optional Google Apps Script endpoint so reviews posted on the page appear automatically. Left empty, the form sends reviews to Kavita on WhatsApp.
- `TESTIMONIALS` — real client reviews to show as cards, for example:
  `{name:"Client name", area:"Education", stars:5, text:"Their review"}`.
- `DEMO_REVIEWS` / `SAMPLE_REVIEWS` — while `DEMO_REVIEWS` is `true`, six placeholder cards marked **Sample** are shown under a "Layout preview" note so the reviews wall can be seen before real reviews exist. Set `DEMO_REVIEWS` to `false` (or replace the samples with real reviews in `TESTIMONIALS`) before going live.

Copy changes (headline, About text, WhatsApp messages in the markup) are in `index.html`. The WhatsApp prefilled messages in `script.js` (`Hello Kavita, ...`, `Review for Kavita`) use the same constant phone number.

## Notes

- The reference design, fonts, palette, 3D models, copy and old brand marks are not used anywhere on the page.
- All names, WhatsApp links, `tel:` links, review messages and footer details point to Kavita Patidar and `+91 98267 73359`.
- The reviews section does not invent testimonials from named clients: the placeholder cards are clearly labelled "Sample" and carry the banner "Layout preview: sample cards only — replace them with real client reviews before going live."
