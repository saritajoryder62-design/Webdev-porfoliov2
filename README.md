# Sarita-Jo Ryder — Portfolio

A single-page portfolio for Sarita-Jo Ryder, a full-stack developer in Rotorua, New Zealand, who spent 12+ years in dairy farming before moving into software. It is live at [saritaryder.space](https://www.saritaryder.space).

The site is plain HTML, CSS and a small amount of vanilla JavaScript. There is no framework, build step or package manager.

## Sections

The page is one long layout with anchor navigation:

- **Hero**: introduction, photo, an "Open to internships & freelance" badge and three buttons: View projects, Get in touch, and Talk to my AI assistant (a voice assistant, see below).
- **Tech stack**: tools grouped into Frontend, Backend, AI & automation, and Tools, each with its logo.
- **Featured projects**: six cards, each with a screenshot, a one-line description, the tech used and a link: Farm Assistant Onboarding, Invoice Automation, Ryder Restore, Imperial Cuts, Tina (Insurance Chatbot) and Real Estate Lead Concierge. A "More sites" strip below links to Stillwater Pilates and Ken Hunter Steel.
- **About**: background in dairy farming and Ryder Restore, plus life outside work.
- **Experience**: a timeline from dairy farming to the current software development internship, followed by a "How I work" list of soft skills.
- **Contact**: an "Email me" button that opens a contact form in a pop-up, plus GitHub and LinkedIn links.

## Project structure

```text
.
├── index.html            # Page markup
├── css/
│   └── styles.css        # All styling: design tokens, layout, responsive rules
├── js/
│   ├── script.js         # Mobile menu, image fallbacks, contact pop-up and form
│   └── voice-widget.js   # Voice assistant button (Vapi)
├── images/
│   ├── sarita-jo.jpg     # Profile photo (hero and About)
│   └── logos/            # Tech stack logos (SVG)
└── assets/
    └── screenshots/      # Project screenshots used on the cards
```

## Running locally

No install is needed. Open `index.html` in a browser.

The voice assistant and contact form need the page served over HTTP, so for a full test run a static file server from the project root, for example:

```bash
npx serve .
```

## How it works

- **Styling**: `css/styles.css` defines colours, fonts, font sizes and spacing as CSS custom properties on `:root`, and the rest of the stylesheet uses them. The theme is light with a green accent. Headings use Newsreader and body text uses Inter, both loaded from Google Fonts.
- **Contact form**: the "Email me" button opens a `<dialog>` with name, email and message fields. `script.js` sends the form to [Formspree](https://formspree.io) with `fetch`, then shows a thank-you message, or an error if sending fails. The pop-up closes with the ✕ button, the Escape key or a click outside it.
- **Voice assistant**: `voice-widget.js` loads the [Vapi](https://vapi.ai) web SDK the first time someone presses "Talk to my AI assistant", then starts a voice call with the assistant. It uses the Vapi **public** key, which is safe to ship in the browser. To limit spam, the browser allows a 3-minute call, a 60-second wait between calls and 3 calls a day. Those limits can be bypassed, so the real limits (call length, usage cap and allowed domains) are also set on the assistant in the Vapi dashboard.
- **Analytics**: [GoatCounter](https://www.goatcounter.com) counts page views.
- **Image fallbacks**: if the photo or a logo file is missing, `script.js` hides it, so the page shows initials or plain text instead of a broken image.

## Deployment

The site is hosted on Netlify, which deploys it from the `newbranch` branch of this GitHub repo with no build step (publish directory `.`). The domain saritaryder.space is registered with Hostinger, and its DNS records point to Netlify.

## Accessibility

The page uses semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), a skip link, visible focus styles, alt text on images and labels on icon-only buttons. Text meets a 4.5:1 contrast ratio, and buttons and links are at least 44px tall for touch.
