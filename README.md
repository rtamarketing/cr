# Creative Remodeling and Design — Website

A new website for Creative Remodeling and Design, a third-generation design-build firm in Cherry Hill, NJ. Built by RTA Marketing.

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS
- `next/font` — Cormorant Garamond (display) + Inter (body)

## Getting started

```bash
npm install
npm run dev
```

The site runs at `http://localhost:3000`.

## Project structure

```
app/
  layout.tsx        # Fonts, metadata, JSON-LD, header + footer
  page.tsx          # Homepage composition
  globals.css       # Tailwind layers + tokens
  api/lead/route.ts # Lead-form stub endpoint
components/
  site/             # Page sections (Hero, Services, Testimonials, etc.)
  ui/               # Brand mark + small SVG icons
public/
  images/           # Photography (currently sourced from creativerd.com)
```

## Brand notes (do not violate)

- Always refer to Creative Remodeling as a **design-build** firm — never "construction company" or "contractor".
- Use **extensive** construction experience, never **expensive**.
- Never publish the registered home address; route all in-person meetings to the Cabinet Design Center showroom in Cherry Hill.
- Avoid mentioning "high-end / wealthy / doctors / attorneys" or any operating-hours limits in public copy.

## Replacing photography

Hero, services and portfolio shots in `public/images/` are pulled from the existing `creativerd.com` Wix site as agreed during onboarding. Filenames are descriptive so any image can be swapped one-for-one when Joe shares dedicated photography.
