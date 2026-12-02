# Ranga Sai & Aruna — Wedding Invitation Website

A responsive, frontend-only South Indian wedding invitation website built with plain HTML, CSS and JavaScript. No backend, database, build step, Node.js or API key is required.

## Run the website

1. Extract the ZIP file.
2. Open `sai_aruna_wedding/index.html` in a modern browser.
3. For a local web server, open a terminal in the `sai_aruna_wedding` folder and run:

   ```bash
   python -m http.server 8000
   ```

4. Visit `http://localhost:8000`.

## IMPORTANT — Where to edit details

Most personal details are in **`assets/config.js`**. Edit this one file to change:

- Groom and bride names
- Family names and hometowns
- Engagement date/time (if you want to show it elsewhere)
- Wedding dinner date and time
- Wedding muhurtham date and time
- Dinner and wedding venue names
- Google Maps links
- Family phone number and WhatsApp number

Dates use `YYYY-MM-DD`; times use 24-hour `HH:MM` in India Standard Time (IST, UTC+05:30).

Current schedule configured:

- Wedding dinner: Friday, 18 December 2026, night (calendar download saves this as a date-only event because an exact dinner time was not supplied).
- Wedding muhurtham: Saturday, 19 December 2026, 4:00 AM.

The user-facing event wording says “18 December · Night” because an exact dinner time was not supplied. The optional dinner calendar download is saved as a date-only event to avoid inventing a start time.

## Project structure

```text
sai_aruna_wedding/
├── index.html          # Page structure and invitation wording
├── README.md           # Setup and editing guide
└── assets/
    ├── config.js       # Main editable wedding details
    ├── style.css       # All theme, layout, responsive styles and animations
    └── app.js          # Countdown, RSVP, sharing, calendar and gallery logic
```

## Interactive features

- Traditional South Indian wedding visual theme
- Responsive mobile navigation
- Countdown to the 19 December 2026, 4:00 AM wedding muhurtham
- Wedding dinner and wedding ceremony event cards
- Google Maps venue links
- RSVP form that opens a pre-filled WhatsApp message
- Share invitation link using the browser share sheet or copy fallback
- Download calendar invitations (`.ics`)
- Local photo selection and fullscreen image preview
- Scroll reveal animations, reading progress and back-to-top control

## Frontend-only limitations

- RSVP opens WhatsApp; responses are not stored in a database.
- Gallery photos selected from a device are local previews only. They are not uploaded or visible to other guests.
- Google Fonts need an internet connection; the site itself is static.

## Publish

Upload the contents of this folder to GitHub Pages, Netlify, Cloudflare Pages, Vercel static hosting or any standard static web host. Keep `index.html` and the `assets` folder together.
