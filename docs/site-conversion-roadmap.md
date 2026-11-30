# Samgyupbob marketing site: HTML to Next.js conversion roadmap

Source: `samgyupbob_unlimited_website.html` (single page, Tailwind CDN, vanilla JS).
Target: this project (Next.js 15 App Router, Supabase refill app).

Work through the phases in order. Tick boxes as you go. Commit after each phase.

## Decisions to make before Phase 5
- [ ] Reservations: **A** save to Supabase / **B** open prefilled SMS or Messenger link / **C** placeholder wording only
- [ ] Stamp card: keep as static explainer / build real loyalty later (separate project)

## Target structure

```
app/
  (site)/
    layout.tsx          Tailwind, fonts, SEO (indexable)
    site.css
    page.tsx            replaces the "scan the QR" page
  (refill)/
    layout.tsx          current layout.tsx, unchanged (noindex)
    globals.css         current file, unchanged
    r/[token]/...       moved here, no code edits
  api/                  stays put
components/site/
  Header.tsx  MobileNav.tsx  Hero.tsx  Logo.tsx  Footer.tsx
  Tiers.tsx (client)  BillEstimator.tsx (client)  Banchan.tsx
  StampCard.tsx (client)  Location.tsx
  BookingProvider.tsx (client)  ReservationForm.tsx  Modal.tsx  Toast.tsx
lib/site-data.ts        tiers, prices, banchan, hours, address
```

Route groups give each side its own root layout, so refill CSS and site CSS never mix.
QR URLs (`/r/<token>`) do not change.

## Phase 0: Prep
- [ ] `git checkout -b marketing-site`
- [ ] Note: `lib/supabase.ts` and `scripts/make-qr.mjs` were not in the source dump; they need no changes

## Phase 1: Restructure routes
- [ ] Create `app/(refill)/`
- [ ] Move `app/layout.tsx`, `app/globals.css`, `app/r/` into `app/(refill)/`
- [ ] Create `app/(site)/layout.tsx` and `app/(site)/page.tsx` (placeholders)
- [ ] Delete old `app/page.tsx` and top-level `app/layout.tsx`
- [ ] `npm run dev`, confirm `/r/<token>` works exactly as before
- [ ] Commit

## Phase 2: Tailwind v4, theme, fonts

```
npm i tailwindcss @tailwindcss/postcss postcss
```

- [ ] Create `postcss.config.mjs`:

```js
export default { plugins: { "@tailwindcss/postcss": {} } };
```

- [ ] Create `app/(site)/site.css`:

```css
@import "tailwindcss";

@theme {
  --color-cream: #F7F2E8;  --color-cream-light: #FFFDF9;  --color-cream-dark: #EDE4D3;
  --color-charcoal: #2A1D17; --color-charcoal-light: #453229; --color-charcoal-muted: #6B564B;
  --color-terracotta: #C84B31; --color-terracotta-hover: #B03D25; --color-terracotta-soft: #F9EAE6;
  --color-gold: #D4B483; --color-gold-light: #E8D5B5; --color-gold-dark: #B5935F;

  --font-sans: var(--font-jakarta), sans-serif;
  --font-display: var(--font-outfit), sans-serif;
  --font-kr: var(--font-noto-kr), sans-serif;

  --shadow-soft: 0 10px 30px -5px rgb(42 29 23 / 0.08);
  --shadow-card: 0 4px 20px -2px rgb(42 29 23 / 0.06);
  --shadow-nav: 0 -4px 20px rgb(42 29 23 / 0.08);

  --animate-stamp: stampPop 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  @keyframes stampPop {
    0% { transform: scale(1.4); opacity: 0; }
    70% { transform: scale(0.95); }
    100% { transform: scale(1); opacity: 1; }
  }
}

@utility no-scrollbar { scrollbar-width: none; &::-webkit-scrollbar { display: none; } }
@utility grill-pattern { background-image: radial-gradient(#D4B483 1px, transparent 1px); background-size: 16px 16px; }
```

- [ ] Create `app/(site)/layout.tsx`:

```tsx
import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans, Noto_Sans_KR } from "next/font/google";
import "./site.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const outfit  = Outfit({ subsets: ["latin"], weight: ["600","700","800","900"], variable: "--font-outfit" });
const noto    = Noto_Sans_KR({ weight: ["500","700","900"], preload: false, variable: "--font-noto-kr" });

export const metadata: Metadata = {
  title: "SAMGYUPBOB UNLIMITED (삼겹살) | Santa Rosa, Laguna",
  description: "Unlimited K-BBQ in Brgy. Dila, Santa Rosa, Laguna.",
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`scroll-smooth ${jakarta.variable} ${outfit.variable} ${noto.variable}`}>
      <body className="bg-cream text-charcoal font-sans antialiased pb-24 md:pb-12 selection:bg-terracotta selection:text-white">
        {children}
      </body>
    </html>
  );
}
```

- [ ] Render a test `<h1 className="bg-terracotta text-white font-display">Test</h1>` on `/` to confirm theme + fonts
- [ ] Commit

## Phase 3: Port static markup
Order (same as the HTML): Header, Hero, Tiers, Banchan, Loyalty, Location, Footer, MobileNav.
Server components unless they need state.

Mechanical conversions:

| HTML | JSX |
|---|---|
| `class=` | `className=` |
| `for=` | `htmlFor=` |
| SVG `stroke-width`, `text-anchor`, `font-family`, `stroke-linecap` | `strokeWidth`, `textAnchor`, `fontFamily`, `strokeLinecap` |
| `<!-- c -->` | `{/* c */}` |
| `onclick="..."` | handled in Phase 4 |
| `&` in text | `&amp;` |
| `<br>`, `<input>` | `<br />`, `<input />` |

- [ ] `lib/site-data.ts` (tiers 199/299/399, banchan, hours 11AM-10PM, address)
- [ ] `Logo.tsx` (the big SVG)
- [ ] Header
- [ ] Hero
- [ ] Tiers (static cards first)
- [ ] Banchan
- [ ] Loyalty (static first)
- [ ] Location (keep the Google Maps link)
- [ ] Footer
- [ ] MobileNav
- [ ] Commit

## Phase 4: Port the interactivity

| HTML function | React replacement |
|---|---|
| `selectTier()` | `Tiers.tsx`: `useState<199 \| 299 \| 399>` |
| `adjustCount()`, `calculateBill()` | `BillEstimator.tsx`: adults/kids/tier as state, total computed in render; share `tier` with Tiers via a parent |
| `renderStamps()`, `toggleStamp()` | `StampCard.tsx`: `useState(2)` + `.map` over 5 slots |
| `openBookingModal(tier, pax)` | `BookingProvider.tsx`: context with `open({ tier, pax })` |
| `handleReservationSubmit` (2 duplicate forms) | one `ReservationForm.tsx` used inline and in the modal |
| `closeConfirmationModal()`, `showToast()` | `Modal.tsx`, `Toast.tsx` driven by context |

- [ ] BookingProvider + Modal
- [ ] ReservationForm (single component)
- [ ] Tiers interactive
- [ ] BillEstimator
- [ ] StampCard
- [ ] Toast
- [ ] Default date = today via effect or lazy init (avoid hydration mismatch)
- [ ] Modals: ESC to close, focus trap, `aria-modal`; conditional rendering instead of `hidden`/`flex` toggling
- [ ] Commit

## Phase 5: Make demo parts real (per your decisions)

Reservations:
- **A, Supabase:** `reservations` table + `app/api/reservations/route.ts`, copying the pattern from `app/api/refill/route.ts` (client idempotency id, caps, 429). Ref code comes from the real row. Needs a way for staff to see them.
- **B, no backend:** form opens a prefilled `sms:` / `m.me/<page>` link; confirmation text becomes "Request sent, we'll confirm shortly."
- **C, placeholder:** remove "instant confirmation" wording and the fake `#SGB-1234` code.

- [ ] Reservation behavior implemented
- [ ] Stamp card: label as demo/explainer or remove tap-to-toggle
- [ ] Messenger button: replace toast with a real `m.me/...` link
- [ ] Commit

## Phase 6: SEO, polish, assets
- [ ] `metadata` with OG tags and canonical
- [ ] `app/robots.ts`: allow `/`, disallow `/r/` and `/api/`
- [ ] `LocalBusiness` JSON-LD (address, hours, price range)
- [ ] `app/icon.png` + OG image
- [ ] Photos (when available) via `next/image` in `public/`
- [ ] Mobile pass: sticky bottom nav, `pb-24`, iOS safe-area inset on booking drawer
- [ ] Commit

## Phase 7: Verify and deploy
- [ ] `npm run build` passes (strict TS)
- [ ] Compare against the original HTML at 390px and 1280px
- [ ] Refill regression: invalid token, closed table, real order, status polling
- [ ] Lighthouse on `/`
- [ ] `/r/<token>` still `noindex`; `/` is indexable
- [ ] QR codes need reprinting only if the domain changes
- [ ] Merge and deploy
