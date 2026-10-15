# SJ.DEV — Portfolio

A single-page personal portfolio for Sarita-Jo, a career-changing software developer (previously 10+ years in dairy farming) looking for a junior developer role or internship in any industry. Built with plain HTML, CSS and a small amount of vanilla JavaScript. There is no framework, build step or package manager.

## Sections

The page is a one-page layout with anchor navigation:

- **Hero** — introduction, call-to-action buttons and a decorative terminal window.
- **Stats** — a short row of headline figures.
- **01 / About** — background and a key-facts list.
- **02 / Stack** — the tools used (JavaScript, React, Node.js, Express, Vite, HTML/CSS, n8n, REST APIs, Git/GitHub, VS Code, Claude Code, Xero API).
- **03 / Work** — twelve project cards. Ten link to a live site (nine on Vercel, one on Netlify): Belle Ridges, Ken Hunter Steel & Engineering, Waihopai Alpaca Co., Lumen — Beauty Edit, Rotorua Landscaping, Independent Artificial Breeding Technician, Wander South, Wai-O-Tapu Poultry, Rotorua Horse School and Farm Assistant Onboarding (Netlify). The tenth, Invoice Automation, shows a screenshot of its n8n workflow (click to enlarge) and links to its GitHub repo instead of a live site. Ryder Restore is still in progress and has no link yet. Each card's image comes from `assets/screenshots/`.
- **04 / Contact** — a contact form (sent through [Formspree](https://formspree.io), with an on-page thank-you message), plus email and GitHub buttons.

## Project structure

```text
.
├── index.html        # Page markup
├── css/
│   └── styles.css    # All styling (design tokens, layout, responsive rules)
├── js/
│   └── script.js     # Mobile nav toggle and contact form submission
└── assets/
    ├── logos/        # aws, github, mission ready, n8n logos
    └── screenshots/  # Desktop and phone screenshots of past projects
```

## Running locally

No install is needed. Open `index.html` in a browser.

To serve it over HTTP instead (optional), run any static file server from the project root, for example:

```bash
npx serve .
```

## How it works

- **Styling** — `css/styles.css` defines colour, spacing, font-size and font-family tokens as CSS custom properties on `:root`, and the rest of the stylesheet uses those tokens. The theme is dark with a cyan accent.
- **Fonts** — Space Grotesk and Space Mono are loaded from Google Fonts, so the page needs an internet connection to show them. Without it, the system font fallbacks are used.
- **JavaScript** — `js/script.js` toggles the mobile navigation menu, updates its `aria-expanded` state, and closes the menu when a nav link is clicked. It also submits the contact form to Formspree with `fetch`, shows a thank-you panel on success and an error message on failure.

## Known gaps

- Only the desktop screenshots are used. The phone screenshots and the files in `assets/logos/` are not referenced by `index.html`.
