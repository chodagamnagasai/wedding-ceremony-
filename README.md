# Ranga Sai & Aruna — Garden Edition Wedding Invitation

A new visual draft of the same frontend-only wedding invitation. This edition uses an elegant garden palette: eucalyptus green, warm ivory, muted terracotta and champagne.

## Run
Open `index.html` in a browser, or run `python -m http.server 8000` from this folder and visit `http://localhost:8000`.

## Edit wedding information
Edit `assets/config.js` for names, family names, dates, times, venue addresses, map links and contact/WhatsApp number.

## Included celebrations
- 3 December 2026 — Turmeric Ceremony
- 3 December 2026 — Engagement Ceremony (family gathering by 6:40 AM; muhurtham at 8:48 AM; Vissakoderu, behind Sai Baba Temple)
- 16 December 2026 — Groom's Pre-Wedding Ceremony
- 18 December 2026, night — Wedding Dinner
- 19 December 2026, 4:00 AM — Wedding Muhurtham
- 22 December 2026 — Post-Wedding Feast

The event descriptions, dates and functionality are retained from the previous draft. Unconfirmed times and venues are marked as to be confirmed. Review all details in `assets/config.js` before publishing.

## Files
- `index.html` — website content
- `assets/config.js` — editable event and couple details
- `assets/style.css` — Garden Edition visual theme
- `assets/app.js` — countdown, responsive navigation, share, WhatsApp RSVP, calendar downloads and photo preview

## Frontend-only notes
RSVP opens WhatsApp and does not save guest responses to a server. Gallery uploads are local browser previews only. No backend, database, Node.js or build process is required.
