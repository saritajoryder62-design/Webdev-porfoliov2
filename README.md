# SJ.DEV — Portfolio

A single-page personal portfolio for Sarita-Jo, a career-changing software developer (previously 10+ years in dairy farming) aiming for agri-tech roles. Built with plain HTML, CSS and a small amount of vanilla JavaScript. There is no framework, build step or package manager.

## Sections

The page is a one-page layout with anchor navigation:

- **Hero** — introduction, call-to-action buttons and a decorative terminal window.
- **Stats** — a short row of headline figures.
- **01 / About** — background and a key-facts list.
- **02 / Stack** — the tools used (JavaScript, React, Node.js, Express, Vite, HTML/CSS, n8n, REST APIs, Git/GitHub, VS Code, Claude Code, Xero API).
- **03 / Work** — four project cards: AgriSync, Lumen — Beauty Edit, Ryder Restore and Invoice Automation.
- **04 / Contact** — email, GitHub and LinkedIn buttons.

## Project structure

```
.
├── index.html        # Page markup
├── css/
│   └── styles.css    # All styling (design tokens, layout, responsive rules)
├── js/
│   └── script.js     # Mobile nav menu toggle
└── assets/
    ├── logos/        # aws, github, mission ready, n8n logos
    └── screenshots/  # Desktop and phone screenshots of past projects
```

## Running locally

No install is needed. Open `index.html` in a browser.

To serve it over HTTP instead (optional), run any static file server from the project root, for example:

```
npx serve .
```

## How it works

- **Styling** — `css/styles.css` defines colour, spacing, font-size and font-family tokens as CSS custom properties on `:root`, and the rest of the stylesheet uses those tokens. The theme is dark with a cyan accent.
- **Fonts** — Space Grotesk and Space Mono are loaded from Google Fonts, so the page needs an internet connection to show them. Without it, the system font fallbacks are used.
- **JavaScript** — `js/script.js` toggles the mobile navigation menu, updates its `aria-expanded` state, and closes the menu when a nav link is clicked.

## Known gaps

- The GitHub and LinkedIn buttons in the contact section are placeholders (`https://github.com`, `https://linkedin.com`) and need real profile URLs.
- The files in `assets/` are not currently referenced by `index.html`.
- Project cards are text only and do not link to live sites or repositories.
