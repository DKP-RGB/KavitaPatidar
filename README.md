# Kavita Patidar — Numerology & Vastu

A single-page website for Kavita Patidar: numerology consultations, Vedic Vastu, a root & destiny number calculator, fees and booking through WhatsApp. The page was redesigned from scratch with its own look, copy and 3D models.

A **Login** button in the header opens a browser-local demo sign-in that unlocks the **Vedic Numerology Dashboard** (`dashboard.html`): a 3×3 Vedic grid, Maha–Antar–Pratyantar Dasha timelines, yearly / monthly / daily grids, prediction search and saved profiles.

## Run it

Open `index.html` directly in a browser, or serve the folder locally:

```powershell
# from D:\projects\KavitaPatidar
python -m http.server 8765
# then open http://127.0.0.1:8765/
```

No build step is needed. The page loads Google Fonts (Fraunces, Manrope) from the web; everything else is local. The dashboard is plain HTML, CSS and JavaScript with no ES modules or `fetch`, so the folder can be served as static files from any host.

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
| `index.html` | Page markup (nav with Login button, hero with orrery, why, numerology tabs, Vastu wheel, how it works, fees, about, reviews, footer, login modal `#authModal`, WhatsApp sheet) |
| `styles.css` | All styles for the sand/teal/marigold theme, including the login modal |
| `script.js` | Site content/config at the top, then tabs, fees, reviews, root/destiny calculator, the planet orrery, the Vastu wheel and the demo login |
| `dashboard.html` | Vedic Numerology Dashboard markup (header, tabs, New User form, results, saved profiles, cell / daily / search modals) |
| `dashboard.css` | Dashboard styles — same sand / teal / marigold tokens as the site, plus light-blue Basic and light-green Destiny highlight colours and mobile bottom-sheet modals |
| `dashboard.js` | Dashboard logic: form, validation, results rendering, Dasha drill-down, yearly / monthly / daily grids, prediction search, saved profiles, auth guard |
| `numerology-core.js` | Pure calculation functions (number reduction, Basic / Destiny / Chaldean name total, Vedic grid, Vimshottari Dasha, yearly / monthly / daily grids). Exposes `window.KP_CORE`; no DOM |
| `numerology-data.js` | All editable interpretation text in English and Hindi. Exposes `window.KP_DATA` (see "Expanding the dictionaries" below) |
| `vendor/three.min.js` | three.js r128 (MIT), used for the two 3D models |
| `vendor/lenis.min.js` | Lenis smooth scrolling (MIT), loaded by the dashboard only; panels marked `data-lenis-prevent` keep native scrolling |
| `assets/kavita-portrait.jpg` | Portrait shown in the About section |
| `assets/favicon-32.png`, `favicon-192.png`, `favicon-512.png`, `apple-touch-icon.png` | Browser tab and home-screen icons: a square crop of Kavita's portrait |
| `favicon.ico` | Classic fallback icon (16/32/48 px) of the same portrait for older browsers and direct `/favicon.ico` requests |

## What to edit

Everything editable lives in the config block at the top of `script.js`:

- `PHONE` — WhatsApp / call number (currently `919826773359`, shown as `+91 98267 73359`).
- `ADDRESS` / `MAP` — leave empty to show the "Consultations by appointment" card in Fees; fill both to show a street address and "Get directions" link instead. The address also appears in the footer.
- `FEES` — service names, notes and optional prices. An empty price shows "Ask on WhatsApp".
- `REVIEWS_URL` — optional Google Apps Script endpoint so reviews posted on the page appear automatically. Left empty, the form sends reviews to Kavita on WhatsApp.
- `TESTIMONIALS` — real client reviews to show as cards, for example:
  `{name:"Client name", area:"Education", stars:5, text:"Their review"}`. These appear next to the review form once added.
- The reviews section shows **real reviews only**. While `TESTIMONIALS` and the live reviews list are both empty, the review wall stays hidden and the page shows the section heading with the review form on its own — no sample cards, placeholder quotes or preview notes are rendered.

Copy changes (headline, About text, WhatsApp messages in the markup) are in `index.html`. The WhatsApp prefilled messages in `script.js` (`Hello Kavita, ...`, `Review for Kavita`) use the same constant phone number.

## Login & Vedic Numerology Dashboard

The **Login** pill in the site header opens a sign-in modal. The page itself shows only clean, user-facing copy: no demo labels, no credentials panel and no technical notes. Internally, sign-in is still **browser-local**, not real security: there is no server, and everything is stored in the visitor's own browser with `localStorage`.

- **Login credentials:** username `kavita123`, password `123` (username is case-insensitive). They are kept in `script.js` and are not shown on the page. A wrong entry shows "Incorrect username or password."
- **Continue with Google** is a simulated front-end flow — it waits briefly, then signs in as "Kavita Patidar" without contacting Google. The on-screen demo notes were removed for a clean, final look, so before going live either wire real Google OAuth or remove the button (`#googleBtn` in `index.html`).
- **Storage keys:** `kp_auth_v1` holds `{name, method, ts}`; `kp_saved_profiles_v1` holds the saved profiles array.
- **After sign-in** the browser goes to `dashboard.html`; the header button then reads **Dashboard**. **Logout** (in the dashboard header) clears the login and returns to `index.html`, and a `storage` event logs out other open tabs too.
- **Deep links:** `index.html?login=1` or `index.html#login` opens the modal automatically. Opening `dashboard.html` without a stored login redirects back to `index.html?login=1`. `dashboard.html#saved` opens the Saved Profiles tab.
- **Browser Back / Forward:** opening the login modal, switching dashboard tabs, opening a dashboard modal (number meaning, daily details, prediction search) and expanding a yearly grid each push a history entry, so the browser Back button closes the modal or returns to the previous tab/year state, and Forward reopens it. Closing a modal with ×, Escape or a backdrop click pops its entry.
- **Smooth scrolling:** the dashboard uses vendored Lenis (`vendor/lenis.min.js`) for page scrolling, stopped while a modal is open; modal panels, the daily table and the Dasha lists scroll natively. With reduced-motion preferences or if Lenis fails to load, native scrolling is used instead.
- The modal closes with Escape, the × button or a backdrop click; keyboard focus is kept inside it and returned to the Login button on close.

### What the dashboard does

- **Tabs:** **New User**, **Saved Profiles** (with a count badge) and a **Prediction Search** button on the right.
- **New User form ("Vedic Numerology Grid"):** Full Name with a live `Name total: X Σ Y` readout, Date of Birth (type `DD-MM-YYYY` with an auto mask and caret preservation, or use the calendar button beside the field — the picker fills the field and both stay in sync; the picker maximum is today), Grid Type selector (Vedic Grid by default, or Lo Shu Grid — changing it updates the badge/description and regenerates a showing reading in that type), From Year / To Year side by side (defaults 2018 and 2030), Clear, Generate and Save Profile.
- **Results:**
  - 3×3 grid of the selected type (rows 4-9-2 / 3-5-7 / 8-1-6): the **Vedic Grid** method places the non-zero digits of the date (15-05-1990 → 1, 5, 5, 1, 9, 9; zeroes ignored) **plus your Basic (Mulank) and Destiny (Bhagyank) numbers** in their cells. Birth-date digits show plain; the added Basic/Destiny digits show circled. The **Basic (Driver)** number tile is highlighted light blue and the **Destiny (Conductor)** number tile light green (a tile that is both gets both highlights and two circled placements). Repeated digits show as 11, 555, 99…, numbers absent from the Vedic grid appear as dashed muted tiles, and a legend explains Basic / Driver, Destiny / Conductor, Both and Not present. Placed tiles that are Basic or Destiny carry a small "Basic", "Destiny" or "Both" tag, and tapping a circled digit explains that it was added as your Basic/Destiny number rather than appearing in the birth date. The **Lo Shu Grid** method instead places only the birth-date digits — Basic/Destiny highlight only when present, with no circled additions.
  - Summary cards: **Basic Number**, **Destiny Number**, **Current MD** (Maha Dasha) and **Current AD** (Antar Dasha), each with its planet and date range.
  - **Maha Dasha** list of 18 periods, **Antar Dasha** list for the selected Maha Dasha, and a **Pratyantar Dasha** list for the selected Antar Dasha (9 sub-periods each). Selecting a row drills down.
  - Predictive insight cards: missing numbers, repeated numbers (double / triple) and quick facts (name total, personal year, how many of the 9 numbers are present).
  - **Yearly Vedic Grid** for every year from From to To, each with a "Monthly Grids for [Year]" expander. Opening a month shows its grid; tapping a month opens a **Daily Details** modal table (`Date | Day | Total`).
- **Every grid number tile is clickable** (main grid, yearly and monthly grids). It opens an interpretation modal with bullet points — e.g. "Single 8", "Double 8 (88)", "Triple 8 (888…)" — with an **EN / हिंदी** toggle. Tiles showing 11, 55 or 99 open the double-number interpretation.
- **Prediction Search:** type any combination of digits 1–9, in any order and with any spacing (`675`, `6 7`, `8 8 3`, `1 2 3 4`) — every combination is searchable. An exact known plane shows as "6 7 5 Emotional Plane"; any other combination gets a generated combination reading built from its planets and keywords (including repeated-digit weight and the plane it belongs to when it is part of one), followed by any planes containing those digits with the numbers still needed, and then each number's own meaning. A "Browse every combination" panel in the modal lists all 9 singles, 36 pairs and 84 triples as clickable chips. Includes EN / हिंदी toggle and example chips.
- **Saved Profiles:** Save Profile stores the name, DOB, year range and grid type (reopening a profile restores its selected type; the same person saved in a different type is a separate entry) (it generates the result first if needed). Saved cards show Basic / Destiny / Name total with an **Open Reading** button (book icon) and a **Delete** button (trash icon; the first tap changes it to "Confirm delete"). Duplicate name + DOB + range updates the existing entry.

### Calculation rules (`numerology-core.js`)

- **Basic (Driver) number** = day of birth reduced to one digit (15 → 1+5 = 6).
- **Destiny (Conductor) number** = all digits of DDMMYYYY summed and reduced (15-05-1990 → 3).
- **Name total** = Chaldean letter values summed (`A I J Q Y`=1 …), raw total and reduced number. Spaces and punctuation are ignored.
- **Grid types** (`GRID_TYPES` in `numerology-core.js`, labels/descriptions in `gridTypes` in `numerology-data.js`): **vedic** (default) also places the Basic and Destiny numbers; **loshu** places birth-date digits only. The form options, badge, hints, saved profiles and yearly/monthly grids all follow the selected type. To add a future grid type: add its flags in `GRID_TYPES` and its EN/HI label/short/desc in `gridTypes` (plus its id in `gridTypeOrder`) — no form or rendering changes needed.
- **Vedic grid** = non-zero digits of DDMMYYYY (zeroes ignored) **plus one placement for the Basic (Mulank) number and one for the Destiny (Bhagyank) number**, in the 4-9-2 / 3-5-7 / 8-1-6 square. When Basic and Destiny are the same digit it is placed twice. `birthCounts` keeps the pure birth-date digits; `counts` (used for tile repeats, missing/repeat insights and plane completeness) is the Vedic total including the placed Basic/Destiny digits. Each cell also carries `birthCount`/`added` so the UI can show added digits circled and explain them in the meaning modal.
- **Vimshottari Dasha** order and lengths: Ketu 7, Venus 20, Sun 6, Moon 10, Mars 7, Rahu 18, Jupiter 16, Saturn 19, Mercury 17 years. 18 Maha Dashas (240 years) start from the planet of the Driver number at birth; Antar and Pratyantar periods are proportional 9-way splits, and "current" uses today's date.
- **Yearly grid** = grid for the same day/month in each year (day clamped for shorter months, e.g. 31 Feb → 28/29). **Monthly grid** = same for each month of a year. **Daily Total** = the day number reduced to one digit (14 → 5, 28 → 1), and rows are shaded green when that total equals the month's Destiny number.
- Validation: real dates only (1900–2100, not in the future); years 1900–2100, From ≤ To, range at most 30 years (`To Year − From Year ≤ 30`).

### Expanding the dictionaries (`numerology-data.js`)

All text lives in `numerology-data.js`, separate from the logic, so new languages or wordings can be added without touching `dashboard.js`:

- `chaldean` — letter → number map.
- `planets[1..9]` — `{en, hi}` planet names.
- `digits[1..9].en` / `.hi` — `{keywords, base[], double[], triple[]}`: the bullet lists shown for Single / Double / Triple occurrences. Add another language by adding e.g. `digits[8].mr = {keywords, base, double, triple}` and adding a matching button in the modal's language toggle.
- `predictions[]` — each plane: `{digits: "6 7 5", en: {title, bullets[]}, hi: {title, bullets[]}}`. Add a new plane by appending `{digits, en, hi}`; the search matches any subset of its digits.
- `insights` — `missing[1..9]`, `repeated[1..9]`, `many[1..9]`, each `{title, text}` (English only at present; add `hi` and switch on it in `dashboard.js` if needed).

Whatever a visitor types is only stored in their own browser. Clear `kp_saved_profiles_v1` and `kp_auth_v1` from the browser's site data to reset.

## Notes

- The reference design, fonts, palette, 3D models, copy and old brand marks are not used anywhere on the page.
- The login, Google sign-in and saved profiles are a front-end demo of the dashboard flow; they are not real authentication and must be backed by a real service before storing any private client data. The site no longer displays demo labels or technical notes about this.
- Numerology readings are traditional guidance text, not medical, legal or financial advice (the dashboard footer says the same).
- All names, WhatsApp links, `tel:` links, review messages and footer details point to Kavita Patidar and `+91 98267 73359`.
- The reviews section does not invent testimonials: no sample or placeholder reviews are shown. It displays only real reviews from `TESTIMONIALS` or the live reviews endpoint; until one exists, the review form is shown by itself.
- Visible site copy contains no file names, code terms, storage notes or developer wording. `<script>`/`<link>` references in the HTML naturally still load the JS and CSS files.
