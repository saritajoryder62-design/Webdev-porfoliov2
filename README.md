# SJ.DEV — Developer Portfolio

A responsive personal portfolio for Sarita-Jo, a software developer based in Ngakuru, Rotorua, New Zealand. It introduces her background and technical skills, highlights selected projects, and provides contact links.

## Features

- About, technology stack, selected work, and contact sections
- Responsive layout with a mobile navigation menu
- Project and brand images stored in `assets/`
- Built with plain HTML, CSS, and JavaScript; no build step or package installation required

## Preview locally

You can open `index.html` directly in a browser, or run a local web server from the project directory:

```bash
python3 -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

## Technology

- HTML
- CSS
- Vanilla JavaScript
- Google Fonts: Space Grotesk and Space Mono

## Project structure

```text
.
├── assets/
│   ├── logos/
│   └── screenshots/
├── css/
│   └── styles.css
├── js/
│   └── script.js
└── index.html
```

## Projects featured

- **AgriSync** — a dairy-farming SaaS concept focused on invoice and milk-production data
- **Lumen — Beauty Edit** — a product showcase built while learning React and Vite
- **Ryder Restore** — a marketing site for a mobile wood-fired sauna business
- **Invoice Automation** — an n8n workflow connecting Gmail invoices with Xero

## Deployment

This is a static website and can be hosted on any static web host. Publish the project files as-is, keeping the `assets/`, `css/`, and `js/` directories alongside `index.html`.

Before publishing, replace the example email and generic GitHub and LinkedIn URLs in the contact section of `index.html` with the correct details.
