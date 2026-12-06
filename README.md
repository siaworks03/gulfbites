# Gulf Bites — Taste of Arabia (franchise connect page)

Plain HTML, CSS and JavaScript. No build step, no dependencies.

## Structure
index.html        markup (edit link URLs here)
css/style.css     all styles (sand + maroon theme from the standee)
js/main.js        menu pop-up viewer (tabs + zoom) and placeholder-link guard
assets/           logo parts, favicon, decor SVGs
assets/menu/      menu-1.jpg ... menu-5.jpg (pages of the menu PDF)

## Edit the links
Open index.html and search for `EDIT THE href`.
- Website: replace `href="#"` on the "Visit Website" card
- Google Reviews: replace `PLACE_ID` with the real Google place id
- Instagram is set to @gulf.bites, Maps searches "Gulf Bites Saidabad Hyderabad" (swap in the exact Maps link if you have it)
- Franchise number: `tel:+919502208438` (2 places) and the visible text

## Change the menu
Replace the images in assets/menu/ and edit the PAGES list at the top of js/main.js.

## Deploy
Vercel / Netlify / GitHub Pages: upload the folder as is (index.html at the top level).
