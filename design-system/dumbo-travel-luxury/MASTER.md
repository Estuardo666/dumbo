# Dumbo Travel Luxury — Brand & Design System (MASTER)

Source of truth for every page. Page-specific overrides go in `pages/<page>.md` and win over this file.
Code implementation: `src/app/globals.css` (tokens) · `src/components/sites/dumbo/primitives.tsx` (components) · machine-readable: `tokens.json`.

---

## 1. Brand

| | |
|---|---|
| Name | Dumbo Travel Luxury (short: Dumbo Travel) |
| Category | High-end private chauffeur service — New York, New Jersey, Connecticut, Long Island |
| Tagline | **Anytime, Anywhere.** |
| Site title | Dumbo Travel Luxury - Book a ride anytime, anywhere. |
| Positioning line | High-end private chauffeur service |
| Personality | Discreet, punctual, premium, calm. Night-time luxury, not flashy. |
| Contact | +1 (347) 844-4949 · info@dumbotravelluxury.com · WhatsApp +13478444949 |
| Social | facebook.com/dumbotravelluxury · instagram.com/dumbotravelluxury · tiktok.com/@dumbotravel · Yelp (East Hampton) |

### Voice & copy
- English, second person ("you"), short confident sentences.
- Recurring promises: punctuality, TLC-licensed drivers, comfort, safety/insurance, 24/7.
- Headlines in sentence case ("Our services", "Ride with peace of mind").
- Eyebrow labels are short phrases: "What we offer", "Finest transport", "High-end private driver service".
- CTAs: "Book a ride", "Book a trip", "Book now", "Explore", "Go to request page".

### Logo
- File: `public/sites/dumbo/img/logo.svg` (gold gradient "D" monogram + DUMBO / TRAVEL Luxury wordmark, viewBox 829×204).
- Favicon: `src/app/icon.png` (from `cropped-ico-2.png`).
- Always on dark backgrounds. Header width 140px, footer 190px, about page 220px.
- Don't recolor, stretch, or place on light/busy photos without a dark overlay.

---

## 2. Color

Dark theme only. Gold is the single accent — use it for emphasis, never for large fills except gold buttons.

| Token | Hex | Use |
|---|---|---|
| `--background` | `#212121` | Page background, header (blurred on scroll) |
| `--surface` | `#272727` | Cards, form panels, booking placeholder |
| `--surface-raised` | `#2C2C2C` | Hover on dark surfaces |
| `--foreground` | `#F5F5F5` | Headings, body text |
| `--muted-foreground` | `#9E9E9E` | Secondary text, captions, footer links |
| `--accent` | `#E0B853` | Gold: eyebrows, icons, gold buttons, arrow badges, focus ring |
| `--accent-strong` | `#D8B251` | Gold hover |
| `--accent-foreground` | `#212121` | Text/icons on gold |
| `--border-accent` | gold @ 50% | Eyebrow pill border, card rings |
| `--overlay` | `rgb(33 33 33 / .76)` | Photo overlays |

Contrast: `#F5F5F5` on `#212121` ≈ 14:1 · `#E0B853` on `#212121` ≈ 8.6:1 · `#9E9E9E` on `#212121` ≈ 5.6:1 (all pass AA).

Photo overlays: gradients from `background/80–95` to transparent so text always sits on dark.

---

## 3. Typography

| Role | Family | Weights | Notes |
|---|---|---|---|
| Display (`font-display`) | **PP Mori** (registered as "Dumbo Span") | 200 / 400 / 600 | Self-hosted `public/sites/dumbo/fonts/PPMori-*.woff`. Headings, buttons, nav. |
| Body (`font-sans`) | **Manrope** | 400–700 | `next/font/google`. Paragraphs, labels. |
| Utility | Sora | — | Loaded, only for legacy booking widget styling. |

### Scale (desktop → mobile via `clamp`)
| Element | Size | Weight | Line-height | Extra |
|---|---|---|---|---|
| H1 hero | 66px (44 min) | 600 | 1.1 | letter-spacing −1px |
| H1 page hero | 72px (40 min) | 600 | 1.1 | |
| H2 section | 52.5px (34–36 min) | 400 | 1.1 | |
| H2 intro (gold) | 52px (32 min) | 400 | 1.1 | color accent |
| H3 card title | 33px | 400 | 1.1 | |
| Feature title | 21.6px | 700 | — | gold |
| Eyebrow / kicker | 18px | 500 | 1.4 | gold |
| Body | 15–16px | 400 | 1.7 | |
| Small / caption | 14px | 400 | — | muted |
| Button | 15px (lg 20px/200) | 400 | 1 | |

**PP Mori quirk:** glyphs sit high in the line box. Put ~2px more padding on top than bottom when centering text in pills/buttons.

---

## 4. Layout & spacing

| Token | Value |
|---|---|
| Container | `1260px`, `calc(100% − 40px)` on small screens (`.container-site`) |
| Section vertical rhythm | 60 / 75 / 90 / 135px |
| Grid gaps | 24px (carousels), 33px (about), 37.5px (promo cards) |
| Header height | 76px, sticky |
| Breakpoints | Tailwind defaults (sm 640 / md 768 / lg 1024) — mobile-first |

### Radius
| Token | Value | Use |
|---|---|---|
| `--radius-card` | 30px | Hero banners, cards, sections, forms |
| Pill | 9999px | Buttons, eyebrows |
| Input | 12px | Form fields |

---

## 5. Components

### Button — `ButtonBody` / `PillButton`
Label + round arrow badge (source: Bricks `bc-arrow-button`). **One component for every CTA.**

| Variant | Root | Label | Badge | Height |
|---|---|---|---|---|
| `outline` (default) | bg background, 1px gold ring, padding 2px 5px | 15px white | 34px gold, dark arrow | 45px |
| `dark` | bg background, faint white ring → gold on hover | 15px white | 34px gold | 45px |
| `gold` | bg gold → gold-strong on hover, padding 4px 5px | 15px 600 dark | 34px light (#F5F5F5) | 49px |
| `size="lg"` | — | 20px weight 200 | 40px | 50px |

- Label padding: `18px` sides, `14px` top / `12px` bottom (optical centering).
- Hover: badge nudges 2px right; 300ms.
- Icons: lucide `ArrowRight` (or `ArrowDown` for in-page jumps), stroke 1.75.
- Variant use: hero → `dark lg`; primary conversion in a section → `gold`; secondary → `outline`; inside link cards → `dark` rendered as `ButtonBody` (non-interactive span).

### Eyebrow
Gold outlined pill: 18px/500 gold text, 1px `border-accent`, radius 18px, padding 7px 14px 4px. Over photos add `bg-background/30–40` + blur.

### Kicker
Same text style as eyebrow, no pill.

### Carousel arrows
44px gold circles, dark arrow, scale 1.05 hover / 0.95 active. Desktop: overlaid at sides (fleet) or centered below (services). Mobile: always below.

### Cards
- **Service card:** 400×500, radius 30, photo + bottom gradient, 33px title, `dark` Explore button, image zoom 1.05 on hover (700ms).
- **Promo card:** min-height 555, radius 30, photo + gradient, eyebrow, H2, text, `outline` button, image zoom on hover.
- **Fleet item:** price (gold 18px) → note (muted 14px) → car PNG (16:9, contain) → name (33px) → passengers (user icon gold).

### Page hero (inner pages)
Rounded (30px) full-container photo, height `clamp(320px, 40vw, 520px)`, centered eyebrow + H1, bottom-up dark gradient.

### Header / menu
Logo left, two-line gold hamburger right. Opens a right drawer (max 400px, slide 450ms): About us · Our services (accordion) · Airports transfers · gold "Book a ride" · social icons. Dialog semantics, focus trap, Escape closes, focus returns to trigger, page scroll locked.

### Footer
Logo + "Anytime, Anywhere." (52px) left; phone, email, gold-ringed 44px social circles right; bottom bar with legal links (≥43px tap height) and "Designed by Stuart 🇪🇨".

### Forms
Panel on `surface`, radius 30. Labels uppercase 13px/600 muted with gold `*` for required. Inputs 48px tall, `background` fill, 1px white/10 border → gold on focus. Submit = `gold` button.

---

## 6. Motion (Framer Motion — `motion/react`)

| Pattern | Spec |
|---|---|
| Section reveal | opacity 0→1, y 32→0, 700ms, ease `[0.22, 1, 0.36, 1]`, once, margin −80px |
| Hero city rotator | every 2.6s, slide up 500ms; all names stay mounted (never empty) |
| Drawer | x 100%→0, 450ms tween, same ease; backdrop fade |
| Accordion | height auto + opacity |
| Hover | 300ms colors/translate; image zoom 700ms |

`prefers-reduced-motion`: all animations/transitions collapse to ~0ms; rotator stops.

---

## 7. Imagery

- Night-time city, black luxury vehicles, chauffeurs in suits, leather interiors.
- Always dark-graded or under a dark gradient; gold highlights welcome.
- Fleet: cut-out PNG/WebP cars on transparent background.
- Assets: `public/sites/dumbo/img/` (see `docs/research/dumbo/BRIEF.md` for source mapping).

---

## 8. Accessibility checklist
- Text contrast ≥ 4.5:1 (see §2).
- Touch targets ≥ 44px (buttons 45–50px, icons 44px).
- Visible focus: 2px gold outline, 3px offset.
- One H1 per page, no skipped levels; all images have `alt` (decorative = `alt=""`).
- Skip-to-content link; icon-only buttons have `aria-label`.

## 9. Don'ts
- No light theme, no second accent color, no gradients on text.
- No hand-rolled buttons — use `PillButton` / `ButtonBody`.
- No raw hex in components — use tokens (`text-accent`, `bg-surface`…).
- No emoji as icons (lucide or brand SVGs only).
