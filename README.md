# Mira Nitro — portfolio

A personal portfolio for a full-stack engineer and interface designer: English-first, motion-led, and built around thirty-one live client sites rather than mockups.

**Live:** https://mira-nitro.vercel.app

![Mira Nitro portfolio — hero](screenshots/desktop-01-hero.jpg)

---

## What's in it

- **Saturn rings around the portrait** — a tilted ring system drawn in CSS (three hairline orbits plus an electric-blue band), split into a back half and a front half so the rings pass behind the photo at the top and in front of it at the bottom. Two dots orbit the outer rings, the whole plane breathes, and a soft ellipse shadow grounds the portrait.
- **Light and dark theme** — one toggle in the nav, a knob that slides between a sun and a moon. The choice is saved in `localStorage`, otherwise it follows the OS preference, and it is applied before first paint so there is no flash. The dark palette flips the paper and ink tokens while keeping the same single electric blue.
- **Skills** — eighteen tools in three columns (Frontend / Backend & data / Craft & delivery) with bars that fill on scroll, a chip cloud of eighteen more, and a "right now" card.
- **Kinetic hero** — split-line type reveal, multiply-blended portrait cutout, mouse parallax, scroll parallax on the portrait stage, orbiting dots, floating stat card and a soft accent aura.
- **Thirty-one project cards** with real screenshots of the live sites, sector filters (Corporate / Platforms / Commerce / Culture / Education / Health), cursor-following 3D tilt, a light sweep on hover and a custom "View site" cursor.
- **Two marquees** — the tech strip, and a reversed serif band of the industries worked in.
- **About** — sticky portrait, principles list.
- **Process** — four steps over a hairline that draws itself as you scroll.
- **Services** — four capability cards with line icons.
- **Contact** — inverted dark panel; the nav switches to dark mode as it passes over it.
- **Motion layer** — loader with a counter, scroll progress bar, word-by-word section titles, staggered scroll reveals, animated stat counters, magnetic buttons, animated section labels. Everything respects `prefers-reduced-motion`.

## Screenshots

| Hero | Dark theme |
| --- | --- |
| ![Hero](screenshots/desktop-01-hero.jpg) | ![Dark theme](screenshots/desktop-07-dark.jpg) |

| Work | Skills |
| --- | --- |
| ![Work](screenshots/desktop-02-work.jpg) | ![Skills](screenshots/desktop-03-skills.jpg) |

| About | Process |
| --- | --- |
| ![About](screenshots/desktop-04-about.jpg) | ![Process](screenshots/desktop-05-process.jpg) |

| Contact | Mobile hero |
| --- | --- |
| ![Contact](screenshots/desktop-06-contact.jpg) | ![Mobile hero](screenshots/mobile-01-hero.jpg) |

More mobile views: [work](screenshots/mobile-02-work.jpg) · [skills](screenshots/mobile-03-skills.jpg) · [contact](screenshots/mobile-04-contact.jpg)

## The projects shown

| Project | Sector | Live site |
| --- | --- | --- |
| Aurelia University | Higher education | https://aurelia-uni.vercel.app |
| Meridian Health | Academic medical centre | https://meridian-health-delta.vercel.app |
| NĀDA | Beauty & skincare store | https://nada-beauty.vercel.app |
| Serein Beauty House | Spa & beauty house | https://serein-beauty.vercel.app |
| Orla & Ivy | Fine jewellery store | https://orla-ivy.vercel.app |
| Serein Skincare | Skincare store | https://serein-lime.vercel.app |
| Paper Petal | Stationery store | https://paper-petal-rho.vercel.app |
| Sentinella | Protective services | https://sentinella-security.vercel.app |
| SIDRA | Private aviation | https://sidra-jet.vercel.app |
| TIK Logistics | Freight & logistics | https://tik-logistics.vercel.app |
| Ashford Vane | Corporate law | https://ashford-vane.vercel.app |
| Plinth | Architecture studio | https://plinth-plum-eight.vercel.app |
| Hasad | Agri export | https://hasad-ruby.vercel.app |
| Signal 24 | Film studio | https://signal24-bice.vercel.app |
| Northcroft | Strategy consulting | https://northcroft-two.vercel.app |
| Hexveil | Cybersecurity | https://hexveil.vercel.app |
| Bosla | Production management platform | https://bosla-system.vercel.app |
| Kestrel Markets | Trading platform concept | https://kestrel-markets-rust.vercel.app |
| Meera | Hypermarket | https://meera-hypermarket.vercel.app |
| Half Light | Film production | https://half-light-7777-c345.vercel.app |
| LAMIA Atelier | Fashion atelier & storefront | https://rosie-builds.github.io/lamia-atelier/ |
| AZURA Airport | International airport | https://azura-henna.vercel.app |
| AZAL | Resorts & hospitality | https://azal-lyart.vercel.app |
| Avora Energy | Energy group | https://avora-energy.vercel.app |
| Aurelis Air | Airline | https://aurelis-air.vercel.app |
| Aureon | Electric cars | https://aureon-motors-three.vercel.app |
| Ashford Private Bank | Private banking | https://ashford-private-bank.vercel.app |
| Cedarline | Engineering studio | https://cedarline-tau.vercel.app |
| Alder | Kitchen design & build | https://alder-kitchens-7777-c345.vercel.app |
| Alder 3D | 3D kitchen planner (PWA) | https://alder-kitchens-3d.vercel.app |
| Mirsad | Arabic security console | https://mirsad-7777-c345.vercel.app |

## Tech

Static HTML, CSS and vanilla JS — no framework, no build step.

- Self-hosted variable fonts (Inter Tight, Instrument Serif, JetBrains Mono), subset to Latin: 237 KB total.
- Cache busting: `css/styles.css?v=N` and `js/app.js?v=N` in `index.html` — bump both when you change either file (the headers in `vercel.json` revalidate them anyway).
- Theme: CSS custom properties on `[data-theme]`, an inline head script that sets the attribute before paint, `localStorage` persistence and a short global colour transition when switching.
- Rings: absolutely positioned planes with `rotate() scaleY()` to fake the tilt, `clip-path` to split front and back halves, `radial-gradient` rings and counter-scaled orbiting dots.
- IntersectionObserver for reveals, counters, the process line and the current nav section; `requestAnimationFrame` for the cursor and parallax.
- Hand-written grain overlay (inline SVG turbulence), CSS grid layouts, `clamp()` type scale.
- Accessibility: skip link, focus-visible rings, semantic landmarks, alt text, reduced-motion fallback, `<noscript>` fallback for every JS-driven reveal.

## Structure

```
index.html          markup + project data
css/fonts.css       self-hosted @font-face declarations
css/styles.css      design tokens, themes, layout, motion
js/app.js           loader, theme, reveals, filters, cursor, parallax
assets/img/         portrait, 31 project screenshots, OG image
assets/fonts/       woff2 files
screenshots/        README screenshots
```

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Note

This is a concept portfolio: the persona is fictional and the project briefs are written for it. Every site linked above is real and live.
