# Darshan More — Personal Portfolio

![Darshan More Portfolio Preview](assets/og-preview.jpg)

A tactile, **Android WebView–first** personal portfolio for **Darshan More** — 2nd-year B.Tech Computer Science undergraduate at **Vijaybhoomi University**, focused on Python development, AI, cybersecurity, backend engineering, infrastructure, and robotics.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/gitxdarshan/darshan-portfolio)

## Highlights

- **Dual Theme Engine (`OPS` / `PAPER`)** — matte obsidian dark mode and archival cream light mode with dynamic `theme-color`.
- **Android WebView & PWA Ready** — thumb-friendly floating bottom dock, safe-area insets, zero horizontal overflow, installable `manifest.json`, and offline-capable Service Worker (`sw.js`).
- **Interactive Redaction Manifesto** — tap hatched censor strips (or **Decrypt all**) to reveal highlights.
- **Viewport Inspector (`HUD`)** — live environment/WebView, viewport, touch, and DPR telemetry overlay.
- **Project Case-Study Bottom Sheet** — tap any of the 7 featured project cards (*Problem → How It Works → Tech Stack → Key Learnings*).
- **Pocket Crypto Workbench** — 100% client-side **Base64 / Hex / ROT13 Codec**, **Shannon Entropy Meter & Token Generator**, and **Caesar Shift Wheel**.
- **Embedded XSS-Safe Command Shell** — mobile-friendly quick command chips (`whoami`, `email`, `education`, `projects`, `skills`, `ai`, `ventures`, `learning`, `socials`, `nmap`, `theme`, `help`).
- **Quick Command Palette (`CMD` / `Ctrl+K`)** — instant navigation, handle copying, and theme/HUD toggles.
- **Custom OG Share Card** — pre-built `1200×630` social preview banner (`assets/og-preview.jpg`) for Telegram, WhatsApp, LinkedIn, and GitHub.

## Deploy on Vercel (Zero Build Setup)

1. Click **Deploy with Vercel** above (or go to [vercel.com/new](https://vercel.com/new) and import `gitxdarshan/darshan-portfolio`).
2. Keep defaults — `vercel.json` automatically configures zero-build static hosting (`outputDirectory: "."`), security headers, PWA manifest headers, and Service Worker scope.
3. Click **Deploy** — your live HTTPS site will be ready in seconds!

## Customize Content

Edit **`config.js`** to update your bio, email, social handles, technical skills, projects, AI/infra logs, ventures (**Genisite**, **UniLoop**), and learning log. Everything across the UI and interactive terminal shell updates automatically from that single file.

## Run Locally

```bash
npm start
# Opens at http://localhost:8080
```

Or check syntax:

```bash
node --check server.js && node --check config.js && node --check app.js && node --check sw.js
```

## Contact & Socials

- **Email:** [darshan.more@vijaybhoomi.edu.in](mailto:darshan.more@vijaybhoomi.edu.in)
- **Telegram:** [@zyreb](https://t.me/zyreb)
- **GitHub:** [@gitxdarshan](https://github.com/gitxdarshan)
- **Instagram:** [@itzdarshann](https://www.instagram.com/itzdarshann) · [@3.2.0.6](https://www.instagram.com/3.2.0.6)
