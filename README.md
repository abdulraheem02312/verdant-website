# VERDANT

A premium botanical e-commerce demo: sculptural indoor plants, designer planters, plant care and gifts.
Tagline: "Bring your space to life."

Live site: https://abdulraheem02312.github.io/verdant-website/

This is a demonstration store. Checkout takes no payment and places no order, reviews are labelled as samples,
and the contact and newsletter forms only save in your browser.

## Features
- 12 pages plus legal pages and a 404 page, with clean URLs
- Cart drawer and cart page, wishlist, instant search, shop filters and sorting
- Product gallery, five-question plant finder (simple rules)
- GSAP and Motion animations with a page transition curtain and reduced-motion support
- Keyboard accessible dialogs (focus trap, Escape, focus return)

## Run locally
```
npm install
npm run dev
```
Then open http://localhost:5180

## Build
- `npm run build`: production build for a site served from the domain root
- `npm run build:pages`: build for GitHub Pages (served from /verdant-website/), adds 404.html so clean URLs work

Tech: Vite, React, TypeScript, Tailwind CSS, React Router, GSAP, Motion.
