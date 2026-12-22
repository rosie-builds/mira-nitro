# Mira Nitro — portfolio

A personal portfolio for a full-stack engineer and interface designer: English-first, motion-led, and built around thirteen live client sites rather than mockups.

**Live:** https://mira-nitro.vercel.app

![Mira Nitro portfolio — hero](screenshots/desktop-01-hero.jpg)

---

## What's in it

- **Kinetic hero** — split-line type reveal, a portrait that blends into the page (multiply-blended cutout), rotating mono badge, mouse parallax and a soft accent aura.
- **Thirteen project cards** with real screenshots of the live sites, sector filters (Corporate / Platforms / Commerce / Culture), hover zoom and a custom "View site" cursor.
- **About** — sticky portrait, principles list, toolkit grid.
- **Process** — four steps over a hairline that draws itself as you scroll.
- **Services** — four capability cards with line icons.
- **Contact** — inverted dark panel; the nav switches to dark mode as it passes over it.
- **Motion layer** — loader with a counter, scroll progress bar, staggered scroll reveals, animated stat counters, magnetic buttons, infinite marquee. Everything respects `prefers-reduced-motion`.

## Screenshots

| Work | About |
| --- | --- |
| ![Work section](screenshots/desktop-02-work.jpg) | ![About section](screenshots/desktop-04-about.jpg) |

| Work grid | Process |
| --- | --- |
| ![Work grid](screenshots/desktop-03-work-grid.jpg) | ![Process](screenshots/desktop-05-process.jpg) |

| Contact | Mobile |
| --- | --- |
| ![Contact](screenshots/desktop-06-contact.jpg) | ![Mobile hero](screenshots/mobile-01-hero.jpg) |

More mobile views: [work](screenshots/mobile-02-work.jpg) · [about](screenshots/mobile-03-about.jpg) · [contact](screenshots/mobile-04-contact.jpg)

## The projects shown

| Project | Sector | Live site |
| --- | --- | --- |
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
| Kestrel Markets | Trading platform | https://kestrel-markets-rust.vercel.app |
| Meera | Hypermarket | https://meera-hypermarket.vercel.app |
| Half Light | Film production | https://half-light-7777-c345.vercel.app |

## Tech

Static HTML, CSS and vanilla JS — no framework, no build step.

- Self-hosted variable fonts (Inter Tight, Instrument Serif, JetBrains Mono), subset to Latin: 237 KB total.
- IntersectionObserver for reveals, counters and the process line; `requestAnimationFrame` for the cursor and parallax.
- Hand-written grain overlay (inline SVG turbulence), CSS grid layouts, `clamp()` type scale.
- Accessibility: skip link, focus-visible rings, semantic landmarks, alt text, reduced-motion fallback, `<noscript>` fallback for every JS-driven reveal.

## Structure

```
index.html          markup + project data
css/fonts.css       self-hosted @font-face declarations
css/styles.css      design tokens, layout, motion
js/app.js           loader, reveals, filters, cursor, parallax
assets/img/         portrait, 13 project screenshots, OG image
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
