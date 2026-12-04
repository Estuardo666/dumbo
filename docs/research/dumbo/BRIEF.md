# dumbotravelluxury.com → Next.js clone

Source: WordPress + Bricks builder. Extracted content in `content/*.json` (via `scripts/extract.js`), raw HTML in `html/`.

## Design tokens (see `src/app/globals.css`)
| Token | Value | Source |
|---|---|---|
| background | #212121 | html bg |
| surface | #272727 | shiny button bg |
| foreground | #F5F5F5 | headings/body |
| muted | #9E9E9E | feature text |
| accent (gold) | #E0B853 | eyebrows, icons, legal titles |
| container | 1260px | `.brxe-container` |
| card radius | 30px | sections/cards |
| Display font | PP Mori (“Dumbo Span”) 200/400/600 | self-hosted woff |
| Body font | Manrope | Google Fonts |

## Route map
| Source | Local |
|---|---|
| `/` | `src/app/page.tsx` |
| `/about-us/` | `src/app/about-us/page.tsx` |
| `/premium-cars-request/` | `src/app/premium-cars-request/page.tsx` (mailto form) |
| 9 service pages, 2 ride pages, 5 legal pages | `src/app/[slug]/page.tsx` + `src/lib/dumbo/content.ts`, `legal.ts` |
| booking pages (`/booking-1/`, `/airport-transfer-booking/`, …) | out of scope → `/booking/` placeholder |

Excluded: demo-*, test*, shop/basket/checkout/my-account, booking-test/cancelled/thanks.

## Known gaps
- Booking widget replaced by a placeholder (call/WhatsApp CTA) — to be implemented.
- Source card "border-beam" animation simplified to a static gold ring.
- Chaty floating "Need help?" widget not reproduced.
- About page contact block on source had placeholder text ("Insert address"); replaced with real phone/email/WhatsApp.
