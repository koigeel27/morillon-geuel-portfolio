# Geuel Morillon – IT 110 Personal Portfolio

**Developer:** Geuel Morillon
**Section:** BSIT AIBJ1
**University:** Caraga State University – Main Campus
**College:** College of Computing and Information Sciences (CCIS)
**Course:** IT 110 – Final Project

## Description
A personal portfolio website whose content is loaded from `data/portfolio.json`
with `fetch()` and rendered into the page with vanilla JavaScript. The HTML only
holds the semantic structure and empty containers.

## Links
- GitHub: https://github.com/koigeel27
- LinkedIn: https://www.linkedin.com/in/geuel-morillon-125a13415/
- Facebook: https://www.facebook.com/share/1DrcQowThG/

## Technologies
HTML5, CSS3 (Flexbox, Grid, media queries), vanilla JavaScript, JSON, GitHub Pages.

## Features
- JSON → `fetch()` → DOM rendering for hero, about, skills, projects, education, contact, and footer
- Loading indicator and a visible error message with a retry button
- Project filter by technology (buttons are generated from the data)
- Project search
- Dark / light mode, remembered between visits
- Mobile menu
- Active navigation link while scrolling
- Back-to-top button
- Semantic HTML, skip link, visible focus styles, descriptive alt text

## Edit the portfolio data
Open `data/portfolio.json`. The personal details, interests, skills, education, social links, and projects are loaded from this file. Save the file and refresh the page after making changes.

## Replace images
- Replace `images/profile.jpg` with the desired portrait. Keep the filename so `portfolio.json` does not need a path change.
- Replace `images/project1.jpg`, `images/project2.jpg`, and `images/project3.jpg` with actual project screenshots when available.
- `project4.jpg` is optional and is not included because no AgriTrack screenshot was supplied.

## Run locally
`fetch()` requires an HTTP server. Open a terminal in this project folder and run:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Testing
Check JSON parsing, JavaScript syntax, navigation, project filtering and search, theme switching, the mobile menu, responsive layouts, contact links, browser console errors, and missing resources. For screenshot capture, use desktop and mobile browser views and save them as `screenshots/desktop.png` and `screenshots/mobile.png`.

## UI kit integration
The supplied Portfolio Design (Community) assets are organized under `assets/`.
The dark-purple visual redesign uses kit backgrounds, gradients, decorative
elements, and skill imagery while retaining the original JSON-driven architecture.

The supplied portrait at `pfp.jpeg` is used as `images/profile.jpg`.
Portfolio-ready project screenshots are supplied under `images/project1.png`
and `images/project2.jpg` through `images/project4.jpg`.

## Testing
Run a local server from this folder:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000` and verify project search/filtering, theme switching,
the mobile menu, navigation, social links, and responsive layout.

## Testing Report
- Passed: `data/portfolio.json` parsed successfully with `ConvertFrom-Json`.
- Passed: `js/script.js` passed `node --check`.
- Passed: the local HTTP server returned HTTP 200 for the page and JSON.
- Passed: browser rendering loaded the Geuel Morillon profile, all sections, and four project cards.
- Passed: project search for "Python" returned exactly one project.
- Passed: the mobile menu opened and closed in the mobile viewport.
- Passed: theme switching changed the saved theme state.
- Passed: all four portfolio-ready project images loaded in the browser.
- Passed: the Campus Lost & Found card uses the supplied dashboard screenshot.
- Passed: project details dialog opened and rendered the selected project's description.
- Passed: PHP project search returned one project.
- Passed: no horizontal overflow was detected at a 390px mobile viewport.
- Passed: all supplied social and email links were rendered from the JSON data.
- Documented limitation: Campus Lost & Found live smoke and security acceptance tests remain outstanding.
- Documented limitation: AgriTrack visible frontend captures use an in-memory mock API; backend database persistence is not claimed.

## Credits
Design and code prepared for the IT 110 final project.
