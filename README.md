# Amit & Ayusha — The Wedding Chronicle

English-only wedding invitation site with three colour palettes:
- `ivory` — Ivory, deep gold, dark charcoal
- `maroon` — Maroon, cream, soft gold
- `blush` — Blush, sage green, warm white

## Choose a palette
The page ships with a "Preview palette" bar at the bottom so you can compare them.
To lock one in for guests:
1. In `index.html`, set `data-theme="..."` on the `<html>` tag (`ivory`, `maroon` or `blush`).
2. Delete the `<div class="palette">…</div>` block near the end of `index.html`.

## Contents
- Cover, family panels, two Halad events (Groom's side and Bride's side), the wedding, rituals and venue
- Map link and "Add to calendar" (Google Calendar) link
- No RSVP section

## Run locally
Open `index.html` in a browser or serve this folder with VS Code Live Server.

## Add music (optional)
Place a properly licensed soft instrumental MP3 at `assets/soft-shehnai.mp3`. Until it exists, the Sound button stays hidden.

## Verify before sharing
1. Add the date, time and venue for both Halad events — search `index.html` for "To be announced".
2. Confirm the exact address and Google Maps pin for Madhav Banquet Hall (the link currently searches by name).
3. Confirm the calendar end time (2:30 PM IST) in the "Add to calendar" link.

## Publish
Upload this folder to your GitHub repository and enable GitHub Pages: Settings → Pages → Deploy from a branch → `main` → `/(root)`.
