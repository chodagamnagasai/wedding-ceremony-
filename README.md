# Ranga Sai & Aruna Wedding Website

A frontend-only wedding invitation website for Ranga Sai and Aruna.

## Included
- Split-portrait landing hero with the bride and groom photos.
- Wedding invitation, live countdown, event timeline, family details and photo gallery.
- Responsive layouts for phones, tablets and desktop screens.
- Collapsible mobile navigation with keyboard and outside-tap handling.
- Gallery optimized into responsive WebP sizes, with tap-to-open photo viewer, previous/next controls and swipe navigation.
- Venue map links and downloadable calendar events for the wedding dinner and muhurtham.
- No RSVP form or visitor photo-upload control.

## Run locally
Open this folder in VS Code and use Live Server, or open `index.html` in a browser.

## Update the invitation
Edit `assets/config.js` to change names, venue details, map links, contact details, wedding date and muhurtham time.

Keep the following asset folders in place:
- `assets/images/` — hero portraits and optimized gallery WebP images.
- `assets/wedding-photos/` — original full-resolution camera photos used as gallery fallbacks.

The gallery uses the optimized files in `assets/images/gallery/` first, so mobile visitors do not need to load the full-resolution originals.

## Deployment
Upload the complete project folder to your static hosting provider. Preserve the relative folder paths so the CSS, JavaScript and image assets continue to load.

## Git note
The downloadable ZIP contains the website source and assets, but not the repository's `.git` history. To keep an existing GitHub repository, copy these updated project files into your current repository folder rather than replacing its `.git` folder.
