# Sarita-Jo Ryder — Portfolio

A single-page portfolio for Sarita-Jo Ryder, a full-stack developer in Rotorua, New Zealand, who spent 12+ years in dairy farming before moving into software. It is live at [saritaryder.space](https://www.saritaryder.space).

The site is plain HTML, CSS and a small amount of vanilla JavaScript. There is no framework, build step or package manager.

## Sections

The page is one long layout with anchor navigation:

- **Hero**: introduction, photo, an "Open to junior dev roles & freelance" badge and three buttons: View projects, Get in touch, and Talk to my AI assistant (a voice assistant, see below).
- **Tech stack**: tools grouped into Frontend, Backend, AI & automation, and Tools, each with its logo.
- **Featured projects**: six cards, each with a screenshot, a one-line description, the tech used and a link: Ryder Restore, Farm Assistant Onboarding, Invoice Automation, Imperial Cuts, Tina (Insurance Chatbot) and Real Estate Lead Concierge. A "More sites" strip below links to Stillwater Pilates and Ken Hunter Steel, followed by a short list of IoT prototypes.
- **About**: background in dairy farming and Ryder Restore, plus life outside work.
- **Experience**: a timeline from dairy farming to the software development internship (18 January to end of March 2027), followed by a "How I work" list of soft skills.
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

## Make your own copy

You are welcome to use this repo as the starting point for your own portfolio. Everything personal is in plain HTML and a few config lines, so you need no build tools.

### 1. Get the code

Fork the repo on GitHub, or clone it and push it to a new repo of your own:

```bash
git clone https://github.com/saritajoryder62-design/Webdev-porfoliov2.git my-portfolio
cd my-portfolio
git remote set-url origin https://github.com/<your-username>/<your-repo>.git
git push -u origin newbranch
```

### 2. Replace the personal content

Work through this list. Search the project for "Sarita" and "saritaryder" afterwards to catch anything you missed.

| What | Where |
| --- | --- |
| Page title and meta description | `<head>` of `index.html` |
| Name, intro text and the "Open to…" badge | Hero section of `index.html` |
| Profile photo | Replace `images/sarita-jo.jpg` (keep the file name, or update the `src` in `index.html`) and update the `alt` text |
| Tech stack | Tech stack section of `index.html`. Logos are in `images/logos/` |
| Project cards and "More sites" strip | Featured projects section of `index.html`. Put screenshots in `assets/screenshots/` and give each one alt text |
| About, Experience and "How I work" | Those sections of `index.html` |
| GitHub, LinkedIn and email links | Nav bar, Contact section and the contact pop-up in `index.html` |
| Footer domain | Footer of `index.html` |
| Colours and fonts | Custom properties on `:root` at the top of `css/styles.css` |

Then connect your own accounts for the three services below. Until you do, the form and the analytics will send to the original owner's accounts, so do this before you publish.

### 3. Contact form (Formspree)

1. Create a free account at [formspree.io](https://formspree.io) and add a new form.
2. Copy the form endpoint, which looks like `https://formspree.io/f/abcdwxyz`.
3. In `index.html`, find `<form class="contact-form"` and replace the `action` URL with your endpoint.

`script.js` reads the URL from the form, so you do not need to change any JavaScript.

### 4. Analytics (GoatCounter)

Create a site at [goatcounter.com](https://www.goatcounter.com), then change `https://sarita.goatcounter.com/count` near the bottom of `index.html` to your own code. To remove analytics, delete that `<script>` tag.

### 5. Voice assistant (Vapi)

The "Talk to my AI assistant" button starts a voice call with an AI assistant that you set up in Vapi. Vapi charges per minute of call time, so set the limits in step 4 below before you share the site.

1. **Create an account** at [vapi.ai](https://vapi.ai).
2. **Create an assistant** in the dashboard. Give it:
   - a first message, for example "Hi, I'm Alex's assistant. Ask me about Alex's projects or experience."
   - a system prompt that describes you: your background, skills, projects, what work you are looking for and how to contact you. Tell it to answer only questions about you and your work, and to keep replies short.
   - a voice and a model of your choice.
3. **Copy the assistant ID** from the assistant's page.
4. **Set the hard limits on the assistant and your account.** The browser code also limits calls (see `MAX_CALL_SECONDS`, `COOLDOWN_SECONDS` and `DAILY_CALL_LIMIT` at the top of `js/voice-widget.js`), but anyone can bypass code that runs in a browser. The real protection is in Vapi:
   - set a maximum call duration on the assistant (this site uses 3 minutes)
   - set a usage or spending limit on your Vapi account
5. **Get your public key** from the API keys page in Vapi. Use the **public** key only. Never put the private key in this repo or any front-end code, because anyone can read it.
6. **Restrict the public key.** In the key's settings:
   - add your site's domain to the allowed origins (for example `https://yourname.com` and `https://www.yourname.com`)
   - limit it to your assistant
   - turn off transient assistants, so nobody can use your key to run a different assistant

   To test on your own machine, add `http://localhost:3000` to the allowed origins while you work, and remove it when you finish.
7. **Paste the values** at the top of `js/voice-widget.js`:

   ```js
   const VAPI_PUBLIC_KEY = "your-public-key";
   const VAPI_ASSISTANT_ID = "your-assistant-id";
   ```

   Also update the comment above them, which names this site's domain.
8. **Test it.** Run `npx serve .`, open the URL it prints, press the button and allow microphone access.

To leave the voice assistant out, set both values to `""`. The button then shows as disabled with the text "Voice assistant is not set up yet". To remove it fully, delete the voice button (`id="voiceBtn"`) and its status line (`id="voiceStatus"`) from the hero of `index.html`, and the `voice-widget.js` `<script>` tag.

### 6. Deploy

Any static host works. On [Netlify](https://www.netlify.com): add a new site from your GitHub repo, choose the branch you deploy from, leave the build command empty and set the publish directory to `.`. Each push to that branch then updates the live site. To use a custom domain, add it in Netlify and point your domain's DNS records to Netlify, then add that domain to the Vapi public key's allowed origins.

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
