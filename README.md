# Aurelian Estates

A luxury real estate website featuring a 240-frame scroll-driven canvas animation, a 25-property portfolio with interactive specifications, and responsive layouts built for desktop and mobile devices.

**Live Website:** [aurelian-homes.vercel.app](https://aurelian-homes.vercel.app) · **Author:** [Lucky Bodar](https://github.com/Lucky-Bodar)

## Privacy Policy

This is a static showcase website. All enquiry and newsletter forms run locally in the browser for demonstration purposes, and no personal information is collected, stored, or shared with third parties.

## Project Structure

```text
Aurelian/
├── index.html          # Main landing page
├── aurelian.html       # Entry target for internal navigation
├── projects.html       # Portfolio showcase with category filters & modal
├── about.html          # Brand story & founder section
├── common.css          # Shared styles & mobile navigation drawer
├── nav.js              # Navigation drawer & scroll handler
├── founder.png         # Founder portrait
├── favicon.svg         # Brand emblem (SVG)
├── favicon.png         # Brand icon (64×64 PNG)
├── favicon-32x32.png   # Tab icon (32×32 PNG)
├── frames/             # 240 architectural animation frames (.jpg)
├── .nojekyll           # Static hosting config for GitHub Pages
└── README.md
```

## Run Locally

```bash
git clone https://github.com/Lucky-Bodar/Aurelian.git
cd Aurelian
python3 -m http.server 8080
```

Open `http://localhost:8080/` in your browser.

---

© 2026 Lucky Bodar · Aurelian Estates
