# 🏛️ AURELIAN ESTATES — Luxury Real Estate & Architectural Advisory

> **Curating India's Finest Addresses**  
> A luxury multi-page architectural real estate web experience featuring a scroll-synchronized 240-frame canvas animation engine, a curated nationwide portfolio of 25 delivered residences, and obsidian-and-gold glassmorphic design.

---

## ✨ Features

- **🎬 Cinematic 240-Frame Scroll Experience**:
  - Smooth scroll-driven HTML5 `<canvas>` sequence (`frames/frame_0001.jpg`–`frame_0240.jpg`, `1440×810`) with atmospheric dark vignette overlay.
  - Two-tier parallel frame preloader (`16` concurrent streams) with `O(1)` adjacent-frame fallback buffering and zero-clear direct overdraw for fluid 60fps scrolling.
  - Dynamic viewport and orientation tracking via `ResizeObserver` and `visualViewport` listeners to preserve background aspect ratios across every device.

- **🌅 Opening Intro Splash & Instant Brand Identity**:
  - Full-screen `"Aurelian"` golden glow entrance reveal with hairline sweep animation and non-blocking dismissal.
  - Inline Base64 PNG favicon paired with `32×32` PNG (`favicon-32x32.png`), `64×64` PNG (`favicon.png`), and scalable vector (`favicon.svg`) gold monogram icons.

- **🏙️ Pan-India Property Discovery**:
  - Hero search bar spanning **7 regional city groups** (*Delhi NCR, Maharashtra, Karnataka, Tamil Nadu, Telangana, Gujarat, West Bengal*), **5 property types** (*Villa, Apartment, Penthouse, Commercial, Plot*), and **5 budget tiers** (*Under ₹1 Cr* through *₹10 Cr+*).
  - Deep-links selected property types via `?type=` query parameters directly into the filtered portfolio view.

- **🏡 Delivered Portfolio (25 Signature Properties)**:
  - Balanced collection of **25 landmark projects** across **5 categories**: **Villas (5)**, **Apartments (5)**, **Penthouses (5)**, **Commercial (5)**, and **Plots (5)** across India's prime locales.
  - Interactive category filter tabs, subtle zoom-out image hover effects, and a responsive **Property Specifications Modal** displaying Type, Area, Price, Description, and direct inquiry actions.

- **🗝️ Complete End-to-End Real Estate Services**:
  - 8-pillar advisory matrix covering *Buy, Sell, Rent & Lease, Property Management, Investment Advisory, Interior Consultation, Legal & Documentation,* and *Construction Oversight*.

- **🏺 Brand Heritage & Founder Spotlight**:
  - Dedicated legacy chronicle (*The Genesis (2009)* in Sadashivanagar, Bengaluru — *Aurelian Genesis*) with animated heritage counters (`17` years, `64` projects, `2,400+` families, `12` cities).
  - Scroll-triggered `IntersectionObserver` smoke-spread portrait reveal (`founder.png`), `Pinyon Script` signature, and philosophy statement by Founder & Managing Director **Lucky Bodar**.

- **📱 Universal Mobile Flex & Drawer Navigation**:
  - Sibling full-screen `#mobDrawer` outside `<nav>` (preventing CSS `backdrop-filter` containment clipping) with scroll locking, `Escape`/backdrop close, and compact landscape phone support down to `280px` foldable widths.
  - Locked media aspect ratios (`16/10` cards & modals, `4/3` heritage media, `380/500` founder portrait) with zero horizontal overflow across portrait and landscape orientations.

- **💬 Private Consultation Booking & AI Concierge**:
  - Interactive consultation booking form (`#cf2`) with real-time field validation and confirmation feedback alongside head office details (*12 Residency Road, Bengaluru*).
  - Floating **Ask Aurelian AI** concierge chat drawer (`#cb` / `#cw`) with quick-action chips (*View properties, Book a site visit, Talk to an agent, Pricing*).

---

## 🛠️ Tech Stack

- **Markup & Structure**: Semantic HTML5 (`viewport-fit=cover`, ARIA navigation drawer & modal states)
- **Styling & Layout**: Vanilla CSS3 (Custom Properties, Glassmorphism, CSS Grid/Flexbox, `clamp()` Fluid Typography, `dvh` & `aspect-ratio` Responsive Architecture)
- **Graphics & Interactivity**: Vanilla ES6+ JavaScript Modules, HTML5 2D Canvas Engine, `IntersectionObserver`, `ResizeObserver`, `visualViewport` API
- **Typography**: Google Fonts (`Cormorant Garamond` for display titles, `Manrope` for UI/editorial copy, `Pinyon Script` for founder signature)
- **Deployment & Hosting**: Static edge hosting via Vercel (`aurelian-homes.vercel.app`) & GitHub Pages (`.nojekyll`)

---

## 📁 Project Structure

```
Aurelian/
├── index.html                  # Primary landing experience (Canvas scroll, Hero, Services, Contact, AI Chat)
├── aurelian.html               # Synchronized entry target referenced by site navigation
├── projects.html               # 25-property filterable portfolio & interactive modal inspector
├── about.html                  # Brand genesis (2009) & Founder Lucky Bodar heritage page
├── common.css                  # Shared CSS design tokens, fluid typography, nav, drawer & footer styles
├── nav.js                      # Accessible mobile drawer controller, scroll-header state & progress bar
├── founder.png                 # Portrait photograph of Founder & Managing Director Lucky Bodar
├── favicon.svg                 # Scalable gold-and-obsidian 'A' emblem
├── favicon.png                 # 64×64 PNG application icon
├── favicon-32x32.png           # 32×32 PNG browser tab icon
├── frames/                     # 240-frame 1440×810 architectural JPEG sequence
│   ├── frame_0001.jpg
│   ├── ...
│   └── frame_0240.jpg
├── .nojekyll                   # Enables direct static hosting on GitHub Pages without Jekyll processing
├── .gitignore                  # Excludes OS metadata, temporary logs & scratch folders
└── README.md                   # Project documentation
```

---

## ⚜️ Design & Engineering

<div align="center">

### **Lucky Bodar**
*Creator, Lead Architect & Designer*

<br>

*“Luxury is not merely an assembly of expensive materials. True luxury is found in the abundance of space, the choreography of natural light, and the profound peace of mind that comes when a home is built with absolute integrity.”*

</div>

---

## 📄 License
MIT License © 2026 **Lucky Bodar**. All rights reserved.
