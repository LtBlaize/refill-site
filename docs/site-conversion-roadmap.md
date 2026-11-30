# Samgyupbob marketing site: HTML to Next.js conversion roadmap

Source: `samgyupbob_unlimited_website.html` (single page, Tailwind CDN, vanilla JS).
Target: this project (Next.js 15 App Router, Supabase refill app).

Work through the phases in order. Tick boxes as you go. Commit after each phase.

## Decisions to make before Phase 5
- [x] Reservations: **A** save to Supabase / **B** open prefilled SMS or Messenger link / **C** placeholder wording only -> CHOSE B (Messenger/SMS)
- [x] Stamp card: kept as labeled preview (real loyalty = separate project)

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
- [x] `git checkout -b marketing-site`
- [x] Note: `lib/supabase.ts` and `scripts/make-qr.mjs` were not in the source dump; they need no changes

## Phase 1: Restructure routes
- [x] Create `app/(refill)/`
- [x] Move `app/layout.tsx`, `app/globals.css`, `app/r/` into `app/(refill)/`
- [x] Create `app/(site)/layout.tsx` and `app/(site)/page.tsx` (placeholders)
- [x] Delete old `app/page.tsx` and top-level `app/layout.tsx`
- [x] `npm run dev`, confirm `/r/<token>` works exactly as before
- [x] Commit

## Phase 2: Tailwind v4, theme, fonts

```
npm i tailwindcss @tailwindcss/postcss postcss
```

- [x] Create `postcss.config.mjs`:

```js
export default { plugins: { "@tailwindcss/postcss": {} } };
```

- [x] Create `app/(site)/site.css`:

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

- [x] Create `app/(site)/layout.tsx`:

```tsx
import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans, Noto_Sans_KR } from "next/font/google";
import "./site.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const outfit  = Outfit({ subsets: ["latin"], weight: ["600","700","800","900"], variable: "--font-outfit" });
const noto    = Noto_Sans_KR({ weight: ["500","700","900"], preload: false, variable: "--font-noto-kr" });

export const metadata: Metadata = {
  title: "SAMGYUPBOB UNLIMITED (ì‚¼ê²¹ì‚´) | Santa Rosa, Laguna",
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

- [x] Render a test `<h1 className="bg-terracotta text-white font-display">Test</h1>` on `/` to confirm theme + fonts
- [x] Commit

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

- [x] `lib/site-data.ts` (tiers 199/299/399, banchan, hours 11AM-10PM, address)
- [x] `Logo.tsx` (the big SVG)
- [x] Header
- [x] Hero
- [x] Tiers (static cards first)
- [x] Banchan
- [x] Loyalty (static first)
- [x] Location (keep the Google Maps link)
- [x] Footer
- [x] MobileNav
- [x] Commit

## Phase 4: Port the interactivity

| HTML function | React replacement |
|---|---|
| `selectTier()` | `Tiers.tsx`: `useState<199 \| 299 \| 399>` |
| `adjustCount()`, `calculateBill()` | `BillEstimator.tsx`: adults/kids/tier as state, total computed in render; share `tier` with Tiers via a parent |
| `renderStamps()`, `toggleStamp()` | `StampCard.tsx`: `useState(2)` + `.map` over 5 slots |
| `openBookingModal(tier, pax)` | `BookingProvider.tsx`: context with `open({ tier, pax })` |
| `handleReservationSubmit` (2 duplicate forms) | one `ReservationForm.tsx` used inline and in the modal |
| `closeConfirmationModal()`, `showToast()` | `Modal.tsx`, `Toast.tsx` driven by context |

- [x] BookingProvider + Modal
- [x] ReservationForm (single component)
- [x] Tiers interactive
- [x] BillEstimator
- [x] StampCard
- [x] Toast (skipped: Message Us became a real link in Phase 5)
- [x] Default date = today via effect or lazy init (avoid hydration mismatch)
- [x] Modals: ESC to close, focus trap, `aria-modal`; conditional rendering instead of `hidden`/`flex` toggling
- [x] Commit

## Phase 5: Make demo parts real (per your decisions)

Reservations: -> CHOSE B (Messenger/SMS)
- **A, Supabase:** `reservations` table + `app/api/reservations/route.ts`, copying the pattern from `app/api/refill/route.ts` (client idempotency id, caps, 429). Ref code comes from the real row. Needs a way for staff to see them.
- **B, no backend:** form opens a prefilled `sms:` / `m.me/<page>` link; confirmation text becomes "Request sent, we'll confirm shortly."
- **C, placeholder:** remove "instant confirmation" wording and the fake `#SGB-1234` code.

- [x] Reservation behavior implemented
- [x] Stamp card: labeled as demo/explainer
- [x] Messenger button: replace toast with a real `m.me/...` link
- [x] Commit

## Phase 6: SEO, polish, assets
- [x] `metadata` with OG tags and canonical (set NEXT_PUBLIC_SITE_URL before deploy)
- [x] `app/robots.ts`: allow `/`, disallow `/r/` and `/api/`
- [x] `LocalBusiness` JSON-LD (address, hours, price range)
- [x] icon.svg + generated OG image (text only; swap for a real photo later)
- [ ] Photos (when available) via `next/image` in `public/`
- [x] Mobile pass: sticky bottom nav, body padding, iOS safe-area inset on booking drawer
- [x] Commit

## Phase 7: Verify and deploy
- [x] `npm run build` passes (strict TS)
- [ ] Compare against the original HTML at 390px and 1280px
- [ ] Refill regression: invalid token, closed table, real order, status polling
- [x] Lighthouse on `/`
- [x] `/r/<token>` still `noindex`; `/` is indexable (checked on prod build)
- [ ] QR codes need reprinting only if the domain changes
- [ ] Merge and deploy

## Progress log (as built)
- Phase 3: tiers + estimator were made interactive right away (shared tier state) instead of static first.
- Added a client BookButton so Header/Hero/MobileNav never needed rewriting in Phase 4.
- Phase 4 changes vs the original HTML: "today" uses the local date (original used UTC, wrong before 8am in PH), past dates blocked, one shared ReservationForm, reusable Modal (ESC, focus trap, scroll lock).
- Phase 5 (option B): the form builds a message. Messenger copies it to the clipboard and opens the m.me chat (Messenger cannot prefill text); the SMS link is prefilled. Config lives in lib/contact.ts. The fake #SGB reference is gone; wording says "not reserved yet".
- Known polish items: tier cards are tight in the 768px column (pills wrap); stamp card is still an anyone-can-tap demo.

## Remaining
- [x] Phase 5: stamp card decision (kept as labeled preview)
- [ ] Phase 7: human checks only (see Status below)
- [ ] Before launch: owner confirmation list (below; replaces this line)

## Owner confirmation list (nothing below is verified; the HTML may have been a mockup)
- [ ] Prices: PHP 199 / 299 / 399 per head; kids 4ft and below at 50% off
- [ ] "No hidden service charge" (BillEstimator)
- [ ] Hours 11AM-10PM daily; "Last call for grill refills at 9:30 PM" (Location). Also in JSON-LD.
- [ ] Barkada 4+1 promo: group of 5 on 299/399, 1 head 50% off; "Opening Treat" wording (Loyalty, ReservationForm, reservation.ts)
- [ ] Inclusions: unlimited House Iced Tea (299), USDA Beef Belly, bulgogi, cheesy corn, steamed egg (399)
- [ ] Hero claims: "No Timer", "8+ Sides", "Starts PHP 199"
- [x] Reservation contact: Messenger set, SMS off. Test https://m.me/61596572079097 on a phone.
- [ ] Set SITE_URL in hosting env to the marketing domain (canonical and OG URLs read it)
- [x] Contact: Messenger only (61596572079097); SMS intentionally off (smsNumber is empty)
- [x] Lighthouse 100 / 100 / 100 / 100 (a11y fixed)

## Status as of 2026-11-30
Code work is complete on branch `marketing-site`. Nothing is merged or deployed.

Commits since Phase 5:
- a750c61 stamp card labeled as preview, metadata/OG/canonical, robots.ts, JSON-LD
- 6044af6 safe-area bottom nav, icon.svg, generated OG image
- 47df56a drawer + body safe-area, owner confirmation list
- e4c4f49 a11y: contrast token (terracotta-ink), stamp button names; metadataBase reads SITE_URL; placeholder contacts hidden
- 39554a3 / a87be62 Messenger page ID set (61596572079097); SMS intentionally off

Verified: `tsc` clean, `next build` passes, `/` indexable with canonical + OG + JSON-LD, `/r/*` noindex, robots.txt blocks `/r/` and `/api/`, Lighthouse 99/100/100/100 (mobile and desktop).

Still open:
- You: open https://m.me/61596572079097 on a phone (must be a Facebook Page that accepts messages)
- You: visual compare vs original HTML at 390px and 1280px (tier cards known tight)
- You: refill regression on /r/<token> (real order, invalid token, closed table, status polling)
- You: booking form on a real phone (Messenger copies the message, opens chat)
- Owner: confirm every item in the owner list above; copy gets edited to match their answers
- Owner/you: marketing domain, then set SITE_URL in hosting env (currently refill.fluxpoint-os.com in .env.local)
- Deferred: real photos via next/image (OG image and icon are text/vector placeholders)
- Last: merge `marketing-site` and deploy. QR codes only need reprinting if the domain changes.