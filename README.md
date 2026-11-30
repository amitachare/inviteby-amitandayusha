# Amit & Ayusha — Wedding Invitation

A responsive, dependency-free wedding invitation website (plain HTML, CSS and JS).

**Lagna:** Sunday, 28 February 2027, 12:26 PM — Madhav Banquet Hall, Kalyan
**Hosted by:** Achare & Mohite Family

## Features
- Folded invitation card intro with falling petals ("Step inside")
- Hero with animated names, rotating mandala and hanging photo garlands that grow as you scroll
- Family details for the groom and the bride
- Gold scratch-to-reveal date card with confetti
- Live countdown, Add to Google Calendar and `.ics` download
- Draggable Then / Now photo comparison
- "Little moments" photo album with 3D page flips (buttons, swipe, arrow keys)
- Functions & Muhurta: Halad Chadavane and Lagna (Antarpat, Mangalashtaka & Saptapadi)
- Venue map card, Open in Google Maps, Get directions, Copy address
- Ambient background music (generated in the browser, toggle button bottom-right)
- `prefers-reduced-motion` support and mobile-first layout

## Files
```
index.html   page structure
style.css    all styling
script.js    behaviour + the CONFIG block at the top
images/      sample photos (couple1.jpg … couple10.jpg, then.jpg, sunrise.jpg)
```

## Customise
Open `script.js` and edit the `CONFIG` block at the top:

- `eventStart` / `eventEnd` — muhurta date and time (ISO format, `+05:30` for IST)
- `venue` / `address` — used for the map, directions, copy button and calendar
- `halad.when` / `halad.venue` — fill in once the Halad Chadavane details are final
- `photos` — paths to your images

### Replacing the sample photos
The files in `images/` are generated placeholders. Drop your own photos in with the **same file names** (portrait, about 4:5, JPG), or change the paths in `CONFIG.photos`.

| File | Used for |
|---|---|
| `couple1.jpg` | hero arch photo, garlands, album |
| `couple2.jpg` | closing monogram ring, garlands, album |
| `couple3.jpg` | "Now" photo in the Then/Now slider |
| `then.jpg` | "Then" photo (a childhood or older photo works well) |
| `couple1–10.jpg` | garland medallions and the album pages |
| `sunrise.jpg` | wide parallax banner (landscape, about 2:1) |

Album captions are in `script.js` (the `CAPS` list inside the album section).

## Run / deploy
Open `index.html` in a browser. For GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.
Google Fonts load from the internet; without it the page falls back to system serif fonts.
