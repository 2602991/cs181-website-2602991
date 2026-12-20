# Rang Tamasha: Cultures of Pakistan

**Name:** Sara Zainab
**Roll number:** 2602991
**Section:** BSCSev-A
**Course:** CS-181 Application of ICT, Assignment-3

## Topic

Rang Tamasha ("a colourful show") is a colourful, multi-page website about the folk instruments, dances, festivals and crafts of Pakistan's six regions: Punjab, Sindh, Khyber Pakhtunkhwa, Balochistan, Gilgit-Baltistan and Azad Jammu & Kashmir.
Visitors can search the culture cards and filter them by region and category, save favourites, and switch to dark mode.

## Live site

**GitHub Pages link:** https://2602991.github.io/cs181-website-2602991/


## How to run it on your computer

The gallery loads `data/items.json` with `fetch`, and browsers block `fetch` for files opened by double-clicking (file://).
Open the folder in VS Code and use the **Live Server** extension, or just use the GitHub Pages link above.

## Features

(Check the week numbers against your lecture slides before submitting.)

| Feature | Week |
|---|---|
| 4 linked pages, semantic HTML, a table, lists, a form with labels, alt text | Week 9 (HTML) |
| One external stylesheet, selectors, box model, web fonts, CSS variables | Week 10 (CSS) |
| Flexbox navigation, CSS Grid gallery, sticky header, mobile-first media queries (600px and 900px) | Week 11 (Layout and responsive design) |
| Form validation with a submit listener and error messages next to the fields | Week 12 (JavaScript events) |
| Gallery cards built from `data/items.json` with fetch, async/await and the DOM | Week 12 (DOM and fetch) |
| Search and filter by region and category with `filter()` and `map()` | Week 12 (JavaScript arrays) |
| Mobile menu with `classList.toggle` | Week 12 (DOM) |
| Dark mode saved with localStorage | Week 13 (localStorage) |
| Favourite hearts saved with localStorage | Week 13 (localStorage) |
| Current year in the footer, Back to top button, reading `?region=` from the URL | Week 13 (BOM) |
| Deployed on GitHub Pages | Week 9 (Cloud and hosting) |

## Screenshots

- Desktop: ![Desktop view](screenshots/desktop.png)
- Mobile: ![Mobile view](screenshots/mobile.png)
- W3C validator result: ![W3C validator](screenshots/validator.png)

## Testing

Tested in: Chrome and Firefox (fill in the versions), and in DevTools device mode at 360px wide.

## Credits

### Photos

Most photos were found through Google Images, so the original photographers are not known. Three photos are used with the photographers' permission. If you are the owner of a photo and want it credited or removed, please contact me.

| File | Used for | Source | Permission |
|---|---|---|---|
| images/dhol.jpg | Dhol | Used with permission from the creator | Permission received |
| images/basant.jpg | Basant, Punjab panel | Found via Google Images, original photographer unknown | Not stated |
| images/ajrak.jpg | Ajrak | Found via Google Images, original photographer unknown | Not stated |
| images/ajrak-shop.jpg | Sindh panel | Found via Google Images, original photographer unknown | Not stated |
| images/sindhi-cultural-day.jpg | Sindhi Cultural Day | Found online, original photographer unknown | Not stated |
| images/rubab.jpg | Rubab | Found online, original photographer unknown | Not stated |
| images/attan.jpg | Attan, Khyber Pakhtunkhwa panel | Used with permission from the artist | Permission received |
| images/balochi-embroidery.jpg | Balochi Embroidery, Balochistan panel | Found via Google Images, original photographer unknown | Not stated |
| images/sibi-mela.jpg | Sibi Mela | Found via Google Images, original photographer unknown | Not stated |
| images/shandur-polo.jpg | Shandur Polo Festival, Gilgit-Baltistan panel | Found via Google Images, original photographer unknown | Not stated |
| images/gb-caps.jpg | Embroidered Caps | Found on Instagram (watermark: artby_nasir) | Not stated |
| images/pashmina.jpg | Pashmina Shawls | Found online, original photographer unknown | Not stated |
| images/pheran.jpg | Pheran | Sahran Photography | Permission received |
| images/pakistan-map.jpg | About page | Found via Google Images, original creator unknown | Not stated |
| images/region-azad-kashmir.jpg | Azad Jammu & Kashmir panel | Found via Google Images, original photographer unknown | Not stated |

(The other `region-*.jpg` files are copies of the photos above, used on the Home page panels.)

### Fonts

Bebas Neue, Italiana, Lalezar and Nunito, from [Google Fonts](https://fonts.google.com/).

### Code and AI

The website code was written with help from Claude (an AI assistant by Anthropic) and then tested and edited by me. The pattern SVG files in `images/` were also drawn with Claude's help.