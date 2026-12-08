<div align="center">

<img src="favicon.svg" alt="Aurelian Estates Monogram" width="84" height="84" />

# AURELIAN ESTATES

### *Curating India's Finest Addresses — Architectural Real Estate Since 2009*

An ultra-luxury, multi-page real estate digital showcase built around a scroll-synchronized **240-frame canvas film engine**, dark champagne-gold glassmorphism, and fluid responsiveness across every mobile, tablet, and desktop aspect ratio.

[![Live Demo — Vercel](https://img.shields.io/badge/Live%20Site-Vercel-08080a?style=for-the-badge&logo=vercel&logoColor=c9a96e)](https://aurelian-homes.vercel.app)
[![GitHub Pages](https://img.shields.io/badge/Live%20Mirror-GitHub%20Pages-08080a?style=for-the-badge&logo=github&logoColor=c9a96e)](https://lucky-bodar.github.io/Aurelian/)
[![Built By Lucky Bodar](https://img.shields.io/badge/Founder%20%26%20Creator-Lucky%20Bodar-c9a96e?style=for-the-badge&labelColor=15120d)](https://github.com/Lucky-Bodar)

[**Explore Live Experience**](https://aurelian-homes.vercel.app) · [**Portfolio Collection**](https://lucky-bodar.github.io/Aurelian/projects.html) · [**Heritage & Founder**](https://lucky-bodar.github.io/Aurelian/about.html)

</div>

---

## ✨ Experience & Highlights

### 🎬 Scroll-Synchronized 240-Frame Canvas Engine
- **Two-Tier Parallel Streaming:** Loads keyframe checkpoints across `frames/frame_0001.jpg`–`frame_0240.jpg` (`1440×810` optimized JPEG sequence) via up to 16 parallel requests, immediately unlocking interaction while filling interstitial frames silently in the background.
- **Zero-Flicker 60fps Interpolation:** Uses hardware-accelerated canvas rendering (`devicePixelRatio` capped at `2`), `O(1)` adjacent-frame buffering fallback, direct canvas overdraw without clear-frame flashing, and smooth `requestAnimationFrame` damping.
- **Dynamic Aspect-Ratio Fitting:** Automatically recomputes cover geometry on viewport resize, mobile browser toolbar shifts (`visualViewport`), `ResizeObserver` events, and portrait/landscape orientation changes.

### 🏛️ Cinematic Opening & Instant Identity
- **Intro Splash Sequence (`#splash`):** Minimalist champagne-gold `"Aurelian"` reveal with a drawing hairline rule and non-blocking dismissal.
- **Zero-Spinner Brand Favicon:** Embedded Base64 PNG monogram supported by `32×32` (`favicon-32x32.png`), `64×64` (`favicon.png`), and scalable vector (`favicon.svg`) assets for instant browser-tab rendering.

### 🏘️ Multi-Page Real Estate Ecosystem
| Page | Route | Purpose & Highlights |
| :--- | :--- | :--- |
| **Flagship Experience** | `index.html` / `aurelian.html` | Scroll-driven hero canvas, multi-city & budget property finder (`7` regional city groups), animated heritage counters (`17` yrs · `64` projects · `2,400+` families · `12` cities), `Signature Collections` preview, `8`-service grid, private visit booking form with validation, and floating **Ask Aurelian AI** concierge widget. |
| **Delivered Portfolio** | `projects.html` | Complete showcase of **25 signature properties** across **5 categories** (*Villas, Apartments, Penthouses, Commercial, Plots*) spanning Bengaluru, Mumbai, New Delhi, Gurugram, Chennai, Hyderabad, Pune, Khandala, Ooty, and Mysuru. Features category filter tabs, URL `?type=` deep-linking from Hero Search, hover zoom-out transitions, and an interactive **Property Specifications Modal**. |
| **Heritage & Founder** | `about.html` | Chronicles *The Genesis (2009)* in Sadashivanagar, Bengaluru (*Aurelian Genesis*) alongside an `IntersectionObserver` scroll-triggered **smoke-spread reveal portrait** (`founder.png`) and quote from Founder & Managing Director **Lucky Bodar**. |

### 📱 Universal Mobile Flex & Aspect-Ratio Engineering
- **Dedicated Sibling Mobile Drawer (`#mobDrawer`):** Decoupled from `<nav>` in the DOM so `backdrop-filter` and transforms never trap `position: fixed`, ensuring zero link overlap across tall smartphones, `280px` foldables, `320px` small phones, and compact `844×390` landscape screens.
- **Locked Media Proportions:** Consistent `aspect-ratio` containers (`16/10` on property/contact cards & modals, `4/3` on heritage showcase imagery, `380/500` on founder portraiture) prevent distortion or horizontal overflow down to `280px` viewport widths.
- **Shared Architecture:** Modular design tokens, navigation drawer controller, and responsive grid rules centralized across [common.css](./common.css) and [nav.js](./nav.js).

---

## 📁 Directory Structure

```text
Aurelian/
├── index.html                  # Primary landing page (Canvas scroll, Hero, Services, Contact, AI Chat)
├── aurelian.html               # Synchronized entry target referenced by multi-page navigation links
├── projects.html               # 25-property filterable portfolio & interactive modal inspector
├── about.html                  # Company history (2009) & Founder Lucky Bodar spotlight page
├── common.css                  # Shared CSS custom properties, typography scale, nav, drawer & footer styles
├── nav.js                      # Accessible mobile drawer toggle, scroll-header state & progress bar
├── founder.png                 # Portrait image of Founder & Managing Director Lucky Bodar
├── favicon.svg                 # Scalable gold-and-obsidian 'A' emblem
├── favicon.png                 # 64×64 PNG application icon
├── favicon-32x32.png           # 32×32 PNG tab icon
├── frames/                     # 240-frame architectural scroll sequence (1440×810 JPEGs)
│   ├── frame_0001.jpg
│   ├── ...
│   └── frame_0240.jpg
├── .nojekyll                   # Enables direct static hosting on GitHub Pages without Jekyll processing
├── .gitignore                  # Ignores macOS system metadata and temporary logs
└── README.md                   # Repository documentation
```

---

## 🎨 Visual Identity & Typography

| Element | Specification | Role |
| :--- | :--- | :--- |
| **Deep Obsidian** | `#08080a` | Primary atmospheric canvas & modal backdrop |
| **Champagne Gold** | `#c9a96e` / `#e2cc9c` | Primary brand accents, dividers, CTAs & borders |
| **Warm Ivory** | `#ffffff` / `#dcd5c9` | High-contrast display headings and editorial copy |
| **Display Serif** | `Cormorant Garamond` | Hero headlines, section titles & brand wordmark |
| **Editorial Sans** | `Manrope` | Body copy, controls, filters & specifications UI |
| **Signature Script** | `Pinyon Script` | Founder typographic signature |

---

## 🛠️ Tech Stack

- **Markup & Structure:** Semantic HTML5 (`viewport-fit=cover`, ARIA dialog & drawer states)
- **Styling & Layout:** Vanilla CSS3 (Custom Properties, CSS Grid, Flexbox, Glassmorphism, `clamp()` fluid typography, `dvh` viewport sizing, `aspect-ratio` containers)
- **Interactivity & Graphics:** Zero-dependency Vanilla ES6+ JavaScript (HTML5 2D Canvas Engine, `IntersectionObserver`, `ResizeObserver`, `visualViewport` listeners, custom form validation & AI chat UI)

---

## 🚀 Running Locally

Because Aurelian Estates uses pure static web technologies with zero build steps or external package dependencies, you can launch it locally in seconds:

```bash
# 1. Clone the repository
git clone https://github.com/Lucky-Bodar/Aurelian.git

# 2. Navigate into the project directory
cd Aurelian

# 3. Start a lightweight local HTTP server
python3 -m http.server 8080
```

Then open your browser and visit:
- **Home:** `http://localhost:8080/`
- **Projects:** `http://localhost:8080/projects.html`
- **About Us:** `http://localhost:8080/about.html`

---

## ⚜️ Author & Founder

<div align="center">

### **Lucky Bodar**
*Founder, Lead Architect & Designer — Aurelian Estates*

[![GitHub](https://img.shields.io/badge/GitHub-@Lucky--Bodar-08080a?style=flat-square&logo=github&logoColor=c9a96e)](https://github.com/Lucky-Bodar)
[![Live Portfolio](https://img.shields.io/badge/Website-aurelian--homes.vercel.app-c9a96e?style=flat-square&labelColor=15120d)](https://aurelian-homes.vercel.app)

*“Luxury is not merely an assembly of expensive materials. True luxury is found in the abundance of space, the choreography of natural light, and the profound peace of mind that comes when a home is built with absolute integrity.”*

</div>

---

<div align="center">

© 2026 **Lucky Bodar** · **Aurelian Estates**. All rights reserved.

</div>
