# Lalbaugcha Raja — Immersive Tribute Website

An unofficial tribute and information site for **Lalbaugcha Raja Sarvajanik Ganeshotsav Mandal**, Mumbai. Built so that visitors *feel* like they've just stepped through the gates of the Lalbaug pandal.

> *Step inside. Let Bappa see you.*

---

## Quick start

```bash
# 1. Install live-server (one-time)
npm install

# 2. Start the dev server
npm start
# → opens at http://localhost:3000
```

If `npm install` complains, install `live-server` globally instead:
```bash
npm install -g live-server
live-server --port=3000
```

You can also just double-click `index.html` to open it in your browser — the site is 100% static HTML, no build step required.

---

## What's built

19 pages, fully styled, fully responsive, all working without any backend:

| Page | Purpose |
|---|---|
| `index.html` | **The entrance.** Hero with arched Bappa frame, marigold petals, the chant, stat ribbon, navas teaser, two-paths cards, Kambli generations, dark seva band, gallery river, final CTA. |
| `history.html` | Full narrative from 1932 → 2026 + ornate vertical timeline with 18 milestones. |
| `live.html` | **Dark / night-pandal background.** YouTube live embed (Mandal's channel), aarti schedule with .ics reminders, multi-channel cards, aarti-explained section. |
| `darshan.html` | Two-queue comparison (Mukh Darshan vs Navsachi Rang), SVG queue route diagram, daily timings, big anti-fraud notice. |
| `plan-your-visit.html` | 2026 utsav dates, best/worst times, what to bring (✓ / ✗ lists), special-needs guidance. |
| `how-to-reach.html` | Embedded Google Map + three station options (Chinchpokli recommended), BEST bus routes, taxi distances from major hubs, pro tips. |
| `seva.html` | Dialysis (NABH 2026), AI Library (24 Feb 2026 with full guest list), blood camps (15,248 bags), Aarogya Utsav 2020, disaster relief, transparent auction. |
| `donate.html` | Big redirect block to the Mandal's official donation page, fraud warnings, three alternatives (blood, volunteer at library, volunteer in queue). |
| `gallery.html` | Six categorised sections (First Look, Devotees, Visarjan, Kambli Workshop, Seva, Archival) with GLightbox. |
| `committee.html` | Founders, three-generation Kambli timeline, full 2025-26 office bearers (President / Secretary / Treasurer / VPs / Joint Secretaries / 24 members), volunteers note. |
| `utsav.html` | Day-by-day 11-day timeline, procession route explainer. |
| `aartis.html` | **Dark background.** Five aartis with Devanagari mantras + transliteration + meaning, ritual-object explainers. |
| `about-mandal.html` | Registered name, mission, values, reach, governance, funding model. |
| `contact.html` | Mandal address + map, social channels, contact form (Formspree) for site corrections. |
| `faq.html` | 17 questions including the big one: **"Are there VIP passes?"** (No.) |
| `announcements.html` | Recent news. |
| `downloads.html` | Brochure / aarti booklet / anti-fraud PDF / .ics download stubs. |
| `privacy-policy.html` | Plain-language privacy policy. |
| `terms.html` | Plain-language terms of use. |

Plus configuration files: `package.json`, `manifest.json` (PWA-installable), `sitemap.xml`, `robots.txt`, `humans.txt`, `llms.txt`, `.well-known/security.txt`.

---

## Tech stack

- **Pure HTML / CSS / vanilla JS** — no framework, no build step
- **Google Fonts**: Cormorant Garamond (display) + Inter (body) + Tiro Devanagari Marathi (sacred text)
- **Vendor libraries via CDN**:
  - [Lenis](https://github.com/studio-freight/lenis) — smooth scroll
  - [VanillaTilt](https://micku7zu.github.io/vanilla-tilt.js/) — 3D card tilt
  - [GLightbox](https://biati-digital.github.io/glightbox/) — gallery lightbox
- **No analytics, no tracking** — just HTML over the wire

---

## What needs human verification before deploy

| Item | Why | Where |
|---|---|---|
| **2026 utsav dates** (14–25 Sep) | Confirm against Mandal's published schedule when released | `index.html`, `plan-your-visit.html`, `utsav.html`, `aartis.html`, `announcements.html` |
| **Aarti exact times** | The Mandal publishes specific times each year — current values are best-known approximations | `live.html`, `aartis.html`, `darshan.html` |
| **Current committee composition** | Composition is re-elected periodically; verify before utsav | `committee.html` |
| **Phone numbers / email** | Deliberately omitted — verify and add from Mandal's official contact page | `contact.html` |
| **YouTube live stream URL** | Update the live-stream embed `channel=` parameter if the Mandal's channel URL changes | `live.html` |
| **Formspree form ID** | Replace `YOUR_FORM_ID_HERE` with your endpoint to activate the contact form | `contact.html` |
| **Real images** | The site ships with SVG illustrations. Real photos transform the experience — see `assets/images/CREDITS.md` for sourcing guide. | `assets/images/` |

---

## Three things to do before deploying

1. **Add real images.** The site is functional without them, but it becomes truly powerful with the actual first-look photo of Bappa, the queue at dawn, the visarjan procession, the Kambli workshop. Follow `assets/images/CREDITS.md` step-by-step. Allow at least one evening.
2. **Activate the contact form.** Sign up at [Formspree](https://formspree.io), get a form ID, and replace `YOUR_FORM_ID_HERE` in `contact.html`. Free tier handles plenty for a tribute site.
3. **Author the four PDFs** referenced on `downloads.html`:
   - `assets/pdf/visitor-info.pdf` — 2-page brochure
   - `assets/pdf/aarti-booklet.pdf` — mantras + meaning, A5
   - `assets/pdf/no-vip-passes.pdf` — share-on-WhatsApp poster
   - `assets/pdf/lalbaugcha-raja-2026.ics` — full calendar
   Easiest path: open the relevant HTML pages, "Print → Save as PDF" with appropriate page settings.

---

## Deployment

Recommended: **Cloudflare Pages** — fast in India, free, drag-and-drop deploy.

1. Push this folder to a GitHub repo.
2. Connect to Cloudflare Pages.
3. Build command: *(none)*. Build output: *(root)*.
4. Set the custom domain — the site is fully static, will work on any path.

Alternatives that work just as well: **Netlify**, **GitHub Pages**, **Vercel**, **Render Static Sites**, or any HTTP server.

---

## Folder structure

```
/
├── index.html                       (the entrance)
├── history.html
├── live.html                        (dark theme)
├── darshan.html
├── plan-your-visit.html
├── how-to-reach.html
├── seva.html
├── donate.html
├── gallery.html
├── committee.html
├── utsav.html
├── aartis.html                      (dark theme)
├── about-mandal.html
├── contact.html
├── faq.html
├── announcements.html
├── downloads.html
├── privacy-policy.html
├── terms.html
├── assets/
│   ├── images/                      (SVG placeholders + CREDITS.md)
│   ├── audio/                       (drop shankh.mp3 here for conch sound)
│   └── pdf/                         (drop brochures here)
├── css/
│   ├── design-tokens.css            (CSS variables)
│   └── styles.css                   (everything else)
├── js/
│   └── main.js                      (interactions, parallax, petals, reminders)
├── .well-known/security.txt
├── research/notes.md                (the source notes — keep for context)
├── package.json
├── manifest.json                    (PWA)
├── sitemap.xml
├── robots.txt
├── humans.txt
├── llms.txt
└── README.md
```

---

## The feeling we're after

When you open `index.html`, the diya flickers in the corner. The chant ribbon scrolls overhead in Devanagari. The marigold petals drift down across the hero. Bappa is in his arched frame, lit by gold. You scroll, and the queue silhouettes appear at the bottom. The stats ribbon glows. You read about the *navas* of 1932. You meet the Kamblis. You see the seva work. You hear the chant in your head.

**If, scrolling down `index.html`, you start humming "Ganpati Bappa Morya" without realising — the site has done its job.**

---

## License

Site code (HTML/CSS/JS/SVG illustrations): MIT licensed by the author (Sharad / 3iOnetra).

Images, when added, retain their original licence — see `assets/images/CREDITS.md`.

---

## Built by

**Sharad** · 3iOnetra · sharad@swadharma.tech

> *॥ गणपती बाप्पा मोरया ॥*

This site is an unofficial tribute. For official information, donations, and the official live broadcast, please visit **[lalbaugcharaja.com](https://lalbaugcharaja.com)**.
