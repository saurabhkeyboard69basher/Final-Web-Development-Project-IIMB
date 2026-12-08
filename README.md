<div align="center">

# HUFT · World of HUFT — Interactive Story & Pet Commerce Experience

**Final Web Development Project · IIMB**  
**Roll Number:** `26121164`

[![Live Website](https://img.shields.io/badge/Live_Website-GitHub_Pages-B91C32?style=for-the-badge)](https://saurabhkeyboard69basher.github.io/Final-Web-Development-Project-IIMB/)
[![Next.js](https://img.shields.io/badge/Next.js-14.2-141213?style=for-the-badge&logo=nextdotjs)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-98.4%25-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![MapLibre GL](https://img.shields.io/badge/3D_Map-@mapcn/map-EAE8E1?style=for-the-badge)](https://maplibre.org/)

*An interactive two-act web experience combining a scroll-choreographed animal empathy fable with a full 40-product flagship digital storefront and 3D Delhi store route planner for **Heads Up For Tails (HUFT)**.*

</div>

---

## Table of Contents

- [1. Project Context & Overview](#1-project-context--overview)
- [2. The Two-Act Funnel: How Visitors Are Hooked & Converted](#2-the-two-act-funnel-how-visitors-are-hooked--converted)
- [3. What We Are Selling & How We Connect](#3-what-we-are-selling--how-we-connect)
- [4. Design Inspirations & Our Differentiating Factors](#4-design-inspirations--our-differentiating-factors)
- [5. Typography & Font Architecture](#5-typography--font-architecture)
- [6. Carousels & Interactive UI Components](#6-carousels--interactive-ui-components)
- [7. Codebase Language Breakdown & Visual Graphs](#7-codebase-language-breakdown--visual-graphs)
- [8. Local Development & Deployment](#8-local-development--deployment)

---

## 1. Project Context & Overview

Most pet e-commerce sites open directly with a generic discount banner and a grid of SKUs. This project takes an **editorial storytelling-first** approach tailored for an Indian audience:

1. **Act I — The Emotional Hook (*"A Tale of Paws and Claws"*)**: A continuous scroll-driven animated story starring **Danny** (a border collie) and **Pepper** (a hen), contrasting how we care for companion animals versus how industrial systems treat farmed animals in India.
2. **Act II — The Brand World (*"World of HUFT"*)**: Rather than leaving visitors with only awareness, a floating interactive CTA (**`Go to World of HUFT`**) seamlessly transitions them into the **Heads Up For Tails (HUFT)** digital flagship—offering **40 real pet care products**, live promo offers, brand chapters (*House of HUFT*), real pet-parent reviews, and a **3D animated route planner** guiding visitors straight to the **Delhi flagship store (Select Citywalk, Saket)**.

---

## 2. The Two-Act Funnel: How Visitors Are Hooked & Converted

```mermaid
flowchart LR
    A["Act I: Hero Road Trip\n(A Tale of Paws and Claws)"] --> B["Separation & Contrast\n(Danny at Home vs. Pepper at Factory)"]
    B --> C["India Impact & Morality\n(Live India Counter · 96% Factory Farmed)"]
    C --> D["Floating CTA Bridge\n(Go to World of HUFT)"]
    D --> E["Crimson 3D Product Stage\n(40 HUFT Products · 10 per Shelf)"]
    E --> F["Live HUFT Deals Ledger\n(Copy Promo Code / Jump to Shelf)"]
    F --> G["3D Route to HUFT Delhi\n(Zoom In -> Follow Route -> Zoom Out)"]
    G --> H["Reach Out / Connect\n(WhatsApp & Email Dispatch)"]
```

### Why the First Half Hooks Visitors

- **Empathy before Commerce**: The hero opens mid-journey with Danny and Pepper riding in the back of a green pickup truck across sunset hills, paired with smooth scroll-scrubbed Theatre.js parallax (`IntroSection`, `JourneySection`, `SeparationSection`).
- **Visual Contrast**: Danny enters a warm home (*HouseholdSection*) while Pepper walks into a stark red-lit factory (*FactorySection*)—anchored by the dialogue bubble *"At least she's not alone"*.
- **Localized India Data**: Instead of generic global figures, the footer counter tracks **6 Indian meat-slaughtered species** (*Fish, Chickens, Goats, Sheep, Ducks, Pigs*), and `/article/morality` presents an India charcoal-sketch map showing **`96%` of animals killed for food in India are factory farmed** alongside Pig and Chicken slaughter-age cards.

---

## 3. What We Are Selling & How We Connect

### Product Catalog (40 Real HUFT Products · 10 per Category)

| Category | Count | Sample Featured Products | Price Range (INR) |
| :--- | :---: | :--- | :---: |
| **Meals & Nutrition** | `10` | Sara's Wholesome Chicken Biryani, Hearty Oven-Baked Dry Food, Orijen Original, Farmina N&D Cat | `₹70 – ₹1,834` |
| **Treats & Chews** | `10` | HUFT YIMT Chicken Biscuits, Dehydrated Chicken Wings, Sara's Jerky, Yakies Chew Bone | `₹99 – ₹475` |
| **Apparel & Gear** | `10` | Bear Hug Cotton Tee, Jaipuri Gul Block-Printed Jacket, Dash Dog Puffer, Rain Dancers Raincoat | `₹600 – ₹2,199` |
| **Toys & Play** | `10` | Puppercorn Squeaky Plush, Flip 'n Slide Brain Puzzle, Chewtastic Tumbler, Dash Mighty Football | `₹224 – ₹1,199` |

### Live Deals & Offers

- **Flash Deal Alert** (`FlashDealAlert.tsx`): Top-left rotating alert with circular HUFT avatar and live progress bar.
- **Live HUFT Deals Ledger** (`#huft-live-deals`):
  - *Buy 4, Get 1 Free on HUFT Treats* (`AUTO-APPLIED`)
  - *Flat ₹149 Off orders above ₹1,799* (`HUFT149`)
  - *Up to 50% Off Apparel & Toys* (`HUFT50`)
  - *Free Express Delivery above ₹699* (`FREESHIP`)

### How We Connect & Send Messages

- **Instant WhatsApp & Email Dispatch (`/contact`)**: Clicking the centered **`Reach Out`** card opens the tilted paper contact form. Submitting **Name**, **Email**, and **Message** automatically composes a prefilled WhatsApp dispatch (`https://wa.me/...`) alongside a direct email fallback.
- **HUFT Care Desk**: Phone `011-4084 5122`, WhatsApp `+91 97175 26240`, Email `hello@headsupfortails.com`, and Head Office directions in Gurugram & Delhi NCR.

---

## 4. Design Inspirations & Our Differentiating Factors

| Source / Inspiration | What We Took Inspiration From | How We Adapted & Differentiated It |
| :--- | :--- | :--- |
| **`endspeciesism.org`** | Scroll-choreographed Theatre.js narrative structure, paper textures, spikey frames, and Danny & Pepper story flow | Re-themed Pepper from pig to **chicken/hen**, updated hero to *"A Tale of Paws and Claws"*, localized stats to **India**, removed top clutter, and added `/media/india-sketch-map.jpg` |
| **`royalbev.com`** | Bold **Crimson (`#B91C32`)**, **Warm Stone (`#EAE8E1`)**, and **Charcoal (`#141213`)** palette, wavy SVG dividers, concentric target rings, and backdrop display typography | Applied to the **World of HUFT** product stage with live category switching, low-opacity category line-art props, and an asymmetric **House of HUFT** dark band |
| **`ui.aceternity.com`** | Interactive 3D perspective card tilt and cursor-tracking specular spotlight | Built into `SpotlightProductStage` with mouse-driven `rotateX`/`rotateY` springs and dynamic radial glare |
| **`motionsites` Skill** | `smoothie-slider` floating floor shadow, active slide indicator, and hover micro-elevation | Paired with a 10-tile interactive shelf dock (`layoutId="activeShelfIndicator"`) and smooth `AnimatePresence` product transitions |
| **`heydamir/unslop` Skill** | Editorial restraint—removing SaaS pill clutter, heavy `font-black` shouts, and boxy white card grids | Replaced boxed deal cards with a clean hairline ledger, unified headings in `Gurajada`, enforced sentence case, and used tabular numerals (`tabular-nums`) |
| **Original Additions** | Custom India localization, live HUFT catalog ingestion, and 3D Store Route animation | Added 40 local HUFT product assets, circular HUFT top-left logo, `base-ui` Flash Deal Alert, and a 3-phase `@mapcn/map` 3D route to **HUFT Delhi** with complete Jammu & Kashmir / Ladakh GeoJSON |

---

## 5. Typography & Font Architecture

| Font Family | Role & Weight | Where Used |
| :--- | :--- | :--- |
| **`Gurajada`** (`font-display`) | Primary editorial display face (`400` normal weight, organic tall proportions) | Story headings, `HUFT / World of HUFT` wordmark, *Heads Up For Tails*, *Live HUFT Deals*, *House of HUFT*, *Join the HUFT Family*, *Route to HUFT Delhi* |
| **`Space Mono`** (`font-mono`) | Tabular technical & telemetry face (`400` / `700`) | Slide index (`1 / 10`), promo codes (`HUFT149`), shelf numbers, and live animal slaughter counters |
| **System Sans-Serif** (`font-sans`) | Clean UI & body copy (`400` regular / `500` medium) | Product descriptions, customer reviews, Quick-View modal highlights, navigation, and form inputs |

---

## 6. Carousels & Interactive UI Components

| Component / System | Library / Implementation | Interactive Behavior |
| :--- | :--- | :--- |
| **Scroll Story Engine** | `Theatre.js` + `Lenis` + `react-intersection-observer` | Scrubbed multi-layer parallax keyframes across all 6 story sections |
| **3D Product Stage & 10-Tile Shelf** | `Framer Motion` (`useMotionValue`, `useTransform`, `AnimatePresence`) | 3D mouse tilt, cursor spotlight, left/right controls, category switcher, and animated Quick-View modal |
| **Quote Slider (`/article/morality`)** | `embla-carousel-react` | Looping editorial quote carousel featuring Gandhi, Pythagoras, Jeremy Bentham, Da Vinci, Emerson, and MLK Jr. |
| **Flash Deal Alert (`Alert9`)** | `@/components/base-ui/alert`, `avatar`, `progress`, `button` | Top-left rotating HUFT deal card with circular logo avatar, live progress bar countdown, and dismiss toggle |
| **3D Route to HUFT Delhi** | `@mapcn/map` (`MapLibre GL`, `MapRoute`, `RouteProgress`, `RouteMarker`, `MapGeoJSON`) | Nominatim geocoding + OSRM driving route + steady 3-phase camera (`zoom in` → `arc-length 3D glide` → `zoom out`) over full India boundary GeoJSON |

---

## 7. Codebase Language Breakdown & Visual Graphs

### Language Distribution (`src/` Source Code Only — `381,240` bytes)

```mermaid
pie title Source Code Languages (Excluding Theatre.js State JSON)
    "TypeScript (.tsx + .ts)" : 98.4
    "CSS (globals.css)" : 1.6
```

### Full `src/` Breakdown (Including `theatre-state.json` — `684,141` bytes)

| Language / File Type | Files | Size (Bytes) | Share of `src/` | Share (Code Only) |
| :--- | :---: | :---: | :---: | :---: |
| **TypeScript React (`.tsx`)** | `38` | `337,456` | `49.3%` | **`88.5%`** |
| **TypeScript Modules (`.ts`)** | `6` | `37,828` | `5.5%` | **`9.9%`** |
| **CSS (`.css`)** | `1` | `5,956` | `0.9%` | **`1.6%`** |
| **JSON Animation State (`.json`)** | `1` | `302,901` | `44.3%` | — |

---

## 8. Local Development & Deployment

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Build production bundle (localhost)
npm run build && npm run start

# 4. Build static export for GitHub Pages
GITHUB_PAGES=true npm run build
```

> **Live Deployment:** Static export is published to the `gh-pages` branch and served at **[https://saurabhkeyboard69basher.github.io/Final-Web-Development-Project-IIMB/](https://saurabhkeyboard69basher.github.io/Final-Web-Development-Project-IIMB/)**.
