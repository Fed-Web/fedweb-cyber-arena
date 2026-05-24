# Cyber Arena — Premium Internet Cafe Landing Page

A modern, dark-themed landing page for a premium internet cafe / e-sports arena. Built with React, Vite, TypeScript, and Tailwind CSS.

## Stack

- **React 18** + **Vite** + **TypeScript**
- **Tailwind CSS** (dark by default, custom neon palette)
- **Lucide React** for icons

## Quick start

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To produce a production build:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/      # Navbar, Hero, Pricing, PricingCard, Amenities, FoodAndBeverage, CTA, Location, Footer, Marquee, Logo
  data/            # site config, pricing tiers, amenities & F&B
  styles/          # global CSS (Tailwind layers + tokens)
  App.tsx          # composes the page
  main.tsx         # entry
```

## Theming

All design tokens live in `tailwind.config.js`:

- **Surfaces:** `ink-950 / 900 / 800 / 700`
- **Accents:** `neon-cyan`, `neon-violet`, `neon-green`, `neon-pink`, `neon-blue`
- **Glows:** `shadow-neon`, `shadow-neon-violet`, `shadow-neon-green`

Reusable button / chip / heading classes are defined under `@layer components` in `src/styles/index.css`.

## Sections

1. **Navbar** — sticky, glassmorphism background, hides into the page on scroll, with a mobile drawer.
2. **Hero** — animated grid + radial glow, headline, dual CTAs, stat strip, and a faux "live rig status" mockup.
3. **Marquee** — infinite hardware/spec ticker.
4. **Pricing** — Regular / VIP / Pro tier cards with full hardware breakdown and accent-colored hover glow.
5. **Amenities** — 4-column grid with hover lift + icon glow.
6. **F&B** — coffee bar, kitchen, energy station cards.
7. **CTA** — booking band with a faux confirmed-booking preview card.
8. **Location** — info column + Google Maps embed (styled to match dark theme).
9. **Footer** — socials, hours (live indicator), and legal.

## Accessibility

- Skip-link to main content.
- All interactive controls have visible focus rings.
- Honors `prefers-reduced-motion`.
- Mobile menu uses `aria-expanded` and traps body scroll.

## Customizing

- Edit `src/data/site.ts` for the cafe name, address, hours, phone, socials, and Google Maps embed URL.
- Edit `src/data/pricing.ts` to change tiers, hardware, and prices.
- Edit `src/data/amenities.ts` for amenity and F&B grids.
