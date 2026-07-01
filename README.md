# 🍛 Royal Spice Restaurant — Premium React Website

A fully production-ready luxury restaurant website built with React + Vite.

## ✨ Features

- **6 Pages**: Home, Menu, About, Gallery, Reservation, Contact
- **3D Rotating Plate** — React Three Fiber + Drei procedural model in the Hero
- **GSAP Scroll Reveal** — smooth fade/slide animations on scroll
- **Framer Motion** — page transition animations + micro-interactions
- **Menu System** — category filters + live search + popular badges
- **Reservation Form** — full client-side validation, confirmation state
- **Gallery Lightbox** — masonry CSS grid + keyboard-friendly lightbox
- **Contact Form** — validation + map placeholder
- **Dark Luxury Theme** — charcoal + gold design system via Tailwind
- **Fully Responsive** — mobile-first, hamburger nav, optimized all breakpoints
- **Loading Screen** — cinematic progress bar on first load
- **SEO Meta Tags** — title, description, OG tags in index.html

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## 🗂 Folder Structure

```
royal-spice/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── common/          # Button, SectionHeading, LoadingScreen
│   │   ├── layout/          # Navbar, Footer, PageTransition
│   │   ├── home/            # Hero, FeaturedDishes, AboutPreview,
│   │   │                    # SpecialOffers, Testimonials,
│   │   │                    # GalleryPreview, CTASections
│   │   ├── menu/            # MenuFilters, DishCard
│   │   ├── reservation/     # ReservationForm
│   │   ├── gallery/         # GalleryGrid (with Lightbox)
│   │   ├── contact/         # ContactForm, ContactInfo, MapPlaceholder
│   │   └── three/           # RotatingPlate3D (R3F scene)
│   ├── data/
│   │   ├── menuData.js      # 14 menu items across 5 categories
│   │   └── siteData.js      # Gallery, testimonials, offers, hours
│   ├── hooks/
│   │   └── useScrollReveal.js  # GSAP ScrollTrigger hook
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── MenuPage.jsx
│   │   ├── AboutPage.jsx
│   │   ├── GalleryPage.jsx
│   │   ├── ReservationPage.jsx
│   │   ├── ContactPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── App.jsx              # Routes + AnimatePresence
│   ├── main.jsx             # React entry point
│   └── index.css            # Tailwind + global styles
├── index.html               # SEO meta tags
├── tailwind.config.js       # Custom gold/charcoal theme
├── vite.config.js
└── package.json
```

## 🎨 Design Tokens

| Token | Value | Use |
|---|---|---|
| `gold-500` | `#d4992c` | Primary accent |
| `charcoal-950` | `#0a0a0c` | Page background |
| `charcoal-900` | `#121216` | Card background |
| `font-display` | Playfair Display | Headings |
| `font-body` | Jost | Body text |

## 🔌 Integrations to Add (Production)

- **Google Maps** — replace `MapPlaceholder` in `ContactComponents.jsx` with `<iframe>` embed
- **Email** — connect `ReservationForm` / `ContactForm` to EmailJS, Formspree, or your API
- **Analytics** — add Google Analytics 4 / Plausible in `index.html`
- **Favicon** — replace `/public/favicon.svg` with your brand icon
- **Images** — replace Unsplash URLs with your own CDN-hosted photography

## 📦 Dependencies

| Package | Purpose |
|---|---|
| `react-router-dom` | Client-side routing |
| `framer-motion` | Page transitions + animations |
| `gsap` | Scroll-triggered reveal animations |
| `@react-three/fiber` | 3D WebGL canvas |
| `@react-three/drei` | 3D helpers (Float, Environment, etc.) |
| `three` | WebGL engine (peer dep) |
| `react-icons` | Icon library |
| `tailwindcss` | Utility-first CSS |

---

Built with passion for Royal Spice Restaurant. © 2025
