# Amit & Ayusha — Wedding Invitation

A responsive, interactive wedding invitation inspired by the supplied reference website. The project is plain HTML, CSS and JavaScript and can be hosted on GitHub Pages or Vercel.

## Files
- `index.html` — page structure and invitation copy
- `style.css` — visual styling and responsive layouts
- `script.js` — customisation data and interactions

## Customise your details
Open `script.js` and edit the `INVITE` object at the top.

```js
const INVITE = {
  weddingDate: "2027-02-14", // YYYY-MM-DD
  weddingTime: "11:30 AM",
  venueName: "Your venue",
  venueAddress: "Full address, city, PIN",
  mapsQuery: "Your venue, city",
  groomHaladDate: "Friday, 12 February 2027 · 10:00 AM",
  groomHaladVenue: "Groom family residence",
  brideHaladDate: "Saturday, 13 February 2027 · 10:00 AM",
  brideHaladVenue: "Bride family residence",
  weddingVenue: "Your wedding venue"
};
```

Leave values blank until confirmed. The date, countdown, calendar link and venue directions update automatically when configured.

## Add your photos
1. Put your images in an `images` folder in the project.
2. Add image paths to `galleryPhotos`, e.g. `["images/photo-1.jpg", "images/photo-2.jpg"]`.
3. The album cycles through the `galleryCaptions` list. For the Then & Now section, replace the two `.compare-placeholder` blocks in `index.html` with your own image elements or set their backgrounds in `style.css`.

## Publish
- **GitHub Pages:** upload the project files to the repository root, then open Settings → Pages and deploy from the `main` branch / root folder.
- **Vercel:** import the GitHub repository; no build command is required and the output directory is `.`.

## Notes
- The design is a close, original recreation of the reference's section sequence and interaction concepts, not a copy of its proprietary source code or original photographs.
- Wedding date, time, venue, Halad dates and Halad venues are intentionally left as editable placeholders because those details have not yet been confirmed for this wedding.
- No RSVP section is included.
