# Geuel Morillon – IT 110 Personal Portfolio

**Developer:** Geuel Morillon
**Section:** BSIT AIBJ1
**University:** Caraga State University – Main Campus
**College:** College of Computing and Information Sciences (CCIS)
**Course:** IT 110 – Final Project

## Description

A responsive personal portfolio website built with HTML, CSS, vanilla JavaScript, and JSON. Portfolio content is stored in `data/portfolio.json`, retrieved using JavaScript `fetch()`, and dynamically rendered into semantic HTML elements.

## Links

- **Live Website:** https://koigeel27.github.io/morillon-geuel-portfolio/
- **GitHub Repository:** https://github.com/koigeel27/morillon-geuel-portfolio
- **GitHub Profile:** https://github.com/koigeel27
- **LinkedIn:** https://www.linkedin.com/in/geuel-morillon-125a13415/
- **Facebook:** https://www.facebook.com/share/1DrcQowThG/

## Technologies

- HTML5
- CSS3 (Flexbox, Grid, and media queries)
- JavaScript (ES6+)
- JSON
- Git and GitHub
- GitHub Pages

## Features

- JSON-driven portfolio content using `fetch()`
- Dynamic rendering of personal information, social links, skills, education, and projects
- Loading indicator and visible error message with retry functionality
- Project filtering by technology
- Project search
- Dark and light theme switching with saved preference
- Responsive mobile navigation
- Active navigation link while scrolling
- Project details dialog
- Back-to-top button
- Semantic HTML structure and accessible navigation features

## Project Structure (Overview)

```text
Morillon_Geuel_AIBJ1/
├── assets/
├── css/
│   └── style.css
├── data/
│   └── portfolio.json
├── images/
│   ├── profile.jpg
│   ├── project1.png
│   ├── project2.jpg
│   ├── project3.jpg
│   └── project4.jpg
├── js/
│   └── script.js
├── screenshots/
│   ├── desktop.png
│   ├── desktop-about-skills.png
│   ├── desktop-skills.png
│   ├── desktop-projects.png
│   ├── desktop-projects-continued.png
│   ├── desktop-education.png
│   ├── desktop-contact.png
│   ├── mobile.png
│   ├── mobile-about-skills.png
│   ├── mobile-about-continued.png
│   ├── mobile-skills.png
│   ├── mobile-skills-continued.png
│   ├── mobile-projects.png
│   ├── mobile-projects-2.png
│   ├── mobile-projects-3.png
│   ├── mobile-projects-4.png
│   ├── mobile-education.png
│   ├── mobile-education-continued.png
│   └── mobile-contact.png
├── index.html
└── README.md
```

## Projects

The portfolio presents four academic and development projects:

1. **Campus Lost & Found Management System** – A platform for reporting, discovering, and claiming lost items.
2. **AgriTrack – Harvest Logbook** – An agricultural logbook interface for managing crop and harvest records. The demonstrated frontend uses a mock API; backend integration and database persistence are not confirmed.
3. **Student Management REST API** – A PHP and MySQL REST API project focused on student record management.
4. **Driver Drowsiness Detection System** – A computer vision project that analyzes eye closure using facial landmarks.

Project descriptions, technologies, images, and repository links are maintained in the portfolio JSON data.

## Editing Portfolio Content

Open `data/portfolio.json` to update personal information, social links, skills, education, and projects.

The website retrieves the JSON data and renders the corresponding content. Adding or updating portfolio entries should generally be done in the JSON file rather than manually editing the HTML.

## Replacing Images

The following image files are used by the portfolio:

- `images/profile.jpg` – Profile portrait
- `images/project1.png` – Campus Lost & Found project
- `images/project2.jpg` – AgriTrack project
- `images/project3.jpg` – Student REST API project
- `images/project4.jpg` – Driver Drowsiness Detection project

Keep the filenames unchanged when replacing images unless the corresponding paths in `data/portfolio.json` are also updated.

## Running Locally

The website uses `fetch()` to retrieve its JSON data, so it should be opened through a local HTTP server rather than directly using `file://`.

From the project folder, run:

```powershell
python -m http.server 8000
```

Then open:

http://localhost:8000

## Testing and Verification

The following checks have been performed during development:

- Portfolio JSON parsing
- JavaScript syntax validation
- Local HTTP server access
- Image file existence, format, and decoding checks
- Live website image resource availability
- Desktop layout review

Additional checks before submission should include:

- Test navigation, project search, and technology filters.
- Test theme switching and mobile navigation.
- Review desktop, tablet, and mobile layouts.
- Check for horizontal overflow and browser console errors.
- Verify project, email, and social links.
- Complete the live JSON modification demonstration required by the project.

## Screenshots

The `screenshots/` folder contains 19 PNG screenshots: seven desktop captures at 1440 × 900 and twelve mobile captures at 390 × 844. They cover the homepage, About section, interests and goals, skills, all four projects, education, contact, and footer. The original `desktop.png` and `mobile.png` are retained as the primary overview screenshots; the additional screenshots provide fuller documentation of the website's sections.

## Credits and Acknowledgment

The visual design of this portfolio was inspired by the supplied **Portfolio Design (Community)** reference material. The original reference displays the name **Ibrahim Memon** and identifies the design as a software engineer portfolio.

Selected visual elements and layout ideas were used as design inspiration. The personal information, portfolio content, project descriptions, JSON-driven architecture, and website implementation were adapted and developed for this IT 110 Final Project.

**Original reference:** Portfolio Design (Community) — Website Design (Figma PDF).

The original reference and its design elements remain attributable to their respective creators and rights holders. This project does not claim ownership of the original reference design.
