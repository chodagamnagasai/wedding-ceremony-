# Ranga Sai & Aruna — Wedding Invitation Website

A responsive, frontend-only wedding invitation website built with HTML, CSS and vanilla JavaScript.

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a browser, or run `python -m http.server 8000` from this folder.
3. Visit `http://localhost:8000`.

## Where to edit
Open **`assets/config.js`**. This is the single place for:
- Couple and family names
- All event dates and descriptions
- Event timings and venues
- Dinner and wedding venue map links
- Contact and WhatsApp number

Keep dates in `YYYY-MM-DD` format and times in 24-hour `HH:MM` format. If a time or venue is not yet confirmed, keep the value blank or use the "to be confirmed" wording.

## Current event timeline
- 3 December 2026 — Turmeric Ceremony
- 3 December 2026 — Engagement Ceremony; family gathering by 6:40 AM, muhurtham at 8:48 AM; Vissakoderu, behind Sai Baba Temple
- 16 December 2026 — Groom's Pre-Wedding Ceremony
- 18 December 2026, night — Wedding Dinner
- 19 December 2026, 4:00 AM — Wedding Muhurtham
- 22 December 2026 — Post-Wedding Feast

The dinner and wedding venue currently show Ananda Inn Function Hall, Bhimavaram, as in the latest project configuration. Other unconfirmed event times and venues are clearly marked for editing.

## Project structure
- `index.html` — page content and sections
- `assets/config.js` — editable wedding details
- `assets/style.css` — all styling and responsive design
- `assets/app.js` — countdown, menu, sharing, RSVP, calendar downloads and gallery interactions

## Frontend-only behaviour
- RSVP prepares a WhatsApp message; it does not save guest responses to a server.
- Photo uploads are local previews in the visitor's browser; they are not uploaded or permanently stored.
- Calendar downloads are generated in the browser.
- No backend, database, build step or Node.js installation is required.

## Before publishing
Check the final event timings, venues, contact number and family names in `assets/config.js`. Upload the folder to any static hosting provider such as GitHub Pages, Netlify or Cloudflare Pages.
