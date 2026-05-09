# Menezes Saplings

A premium, nature-themed e-commerce website for **Menezes Saplings**, a sapling nursery focused on coconut and arecanut agricultural plants.

The site is designed to feel calm, organic, trustworthy, and handcrafted, with a mobile-first shopping experience, elegant motion, and a soft farm-inspired visual system.

## Live Preview

Run the project locally and open:

```bash
http://localhost:5173/
```

The shop is available as a separate page:

```bash
http://localhost:5173/shop
```

## Highlights

- Fully responsive React website
- Dedicated home and shop pages
- Premium light-mode nature aesthetic
- Sticky glassmorphism navbar
- Circular cropped brand logo usage
- Cinematic hero section with local nursery image
- Smooth page transitions
- Scroll reveal animations
- Product filtering for:
  - All Saplings
  - Arecanuts
  - Coconuts
- Premium product cards with bevel depth
- Quantity selector for every product
- Animated add-to-cart feedback
- Live cart count badge
- Mobile bottom-sheet cart
- Desktop floating side cart
- Toast notifications
- Place-order success popup
- Subtle nature-style confetti animation

## Tech Stack

- React
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React icons

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```text
.
├── public
│   ├── hero-saplings.jpg
│   └── menezes-logo.jpeg
├── src
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## Product Data

Product categories and breeds are currently defined in `src/App.jsx`.

Current categories:

- Arecanut Breeds
- Coconut Breeds

All product prices are intentionally set to `₹0` for now, so future pricing can be added easily in the product data structure.

## Design Direction

The visual system is inspired by:

- Fresh leaves
- Coconut farms
- Wet soil
- Nature sunlight
- Arecanut plantations

The palette uses deep forest green, sage green, soft leaf green, coconut cream, light earthy beige, and warm white tones.

## Notes

This project is built as a polished frontend prototype with local cart behavior. Checkout/order placement currently shows a success interaction and does not connect to a backend or payment system.

