# Amit & Ayusha — Wedding Invitation Website

This is a responsive, bilingual wedding invitation website inspired by the supplied screen recording.

## Included interactions
- Opening invitation/envelope transition
- English / Marathi text toggle
- Gold scratch-to-reveal date card
- Live countdown
- Google Calendar link
- Draggable then/now comparison
- Five-page photo album with next/previous controls
- Halad events for both Groom and Bride sides
- Lagna ceremony details including Antarpat, Mangalashtaka and Saptapadi
- Venue/map link
- No RSVP section

## Important: add your own photographs
The reference recording contains another couple's photographs. They have intentionally NOT been reused. Replace the `.photo-placeholder` blocks with your own photos.

For example:
```html
<div class="photo-placeholder">
  <img src="assets/amit-ayusha-hero.jpg" alt="Amit and Ayusha">
</div>
```
Add this CSS:
```css
.photo-placeholder img { width:100%; height:100%; object-fit:cover; position:absolute; inset:0; }
```

## Update the real wedding date, muhurta, and venues
Open `script.js` and edit the `WEDDING` object at the top. Replace:
- `date` with the actual wedding date/time in ISO format
- `dateLabel`, `revealedDate`, and `year`
- `calendarLocation` and `mapUrl`

Then edit the three event cards in `index.html` to add exact Halad dates/times/venues and the Lagna muhurta and venue.

## Preview
Open `index.html` in a browser. For GitHub Pages, upload all files and enable Pages from the repository settings.
