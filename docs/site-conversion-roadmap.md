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
    r/[token]/...       moved here; one edit (2026-12-01): closed table redirects to /
  api/                  stays put
components/site/
  Header.tsx  MobileNav.tsx  Hero.tsx  Logo.tsx  Footer.tsx
  Tiers.tsx (client)  BillEstimator.tsx (client)  Banchan.tsx
  StampCard.tsx (client)  Location.tsx
  BookingProvider.tsx (client)  ReservationForm.tsx  Modal.tsx  Toast.tsx
lib/site-data.ts        tiers, prices, banchan, hours, address
```

Route groups give each side its own root layout, so refill CSS and site CSS never mix.
The `/r/<token>` URL shape does not change, but the real business needs its own tokens (see Go-live plan).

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
- [x] Refill regression on the LuxeSamG test account (2026-12-01): invalid token, closed table, real order, status polling all pass. Double-tap on Submit verified (one request sent). Not confirmed: kitchen printer/display output.
- [x] Lighthouse on `/`
- [x] `/r/<token>` still `noindex`; `/` is indexable (checked on prod build)
- [ ] QR codes: the old rule "reprint only if the domain changes" no longer holds. The real Samgyupbob business gets its own tables and tokens, so new QR codes must be printed. LuxeSamG tokens are test-only.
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
- [x] Hours: 4:00 PM-12:00 AM daily (set 2026-11-30). Update site-data.ts, Location.tsx and JsonLd.tsx (opens 16:00, closes 24:00). Remove the old last-call line everywhere.
- [ ] Refill last-call time: UNVERIFIED - owner confirmation required. Publish no last-call time anywhere (Location, JSON-LD, OG image, booking message). Do not assume 11:00 PM because closing is midnight.
- [ ] Barkada 4+1 promo: group of 5 on 299/399, 1 head 50% off; "Opening Treat" wording (Loyalty, ReservationForm, reservation.ts)
- [ ] Inclusions: unlimited House Iced Tea (299), USDA Beef Belly, bulgogi, cheesy corn, steamed egg (399)
- [ ] Hero claims: "No Timer", "8+ Sides", "Starts PHP 199"
- [x] Reservation contact: Messenger set, SMS off. Test https://m.me/61596572079097 on a phone.
- [ ] Set SITE_URL in hosting env to the marketing domain (canonical and OG URLs read it). Domain is a new Samgyupbob subdomain, not created yet; refill.fluxpoint-os.com is the test host only.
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
- DONE 2026-12-01: refill regression on /r/<token> (real order, invalid token, closed table, status polling), on LuxeSamG
- You: booking form on a real phone (Messenger copies the message, opens chat)
- Owner: confirm every item in the owner list above; copy gets edited to match their answers
- Owner/you: marketing domain, then set SITE_URL in hosting env (currently refill.fluxpoint-os.com in .env.local, which is the test host; a new Samgyupbob subdomain is planned)
- Deferred: real photos via next/image (OG image and icon are text/vector placeholders)
- Last: merge `marketing-site` and deploy. Real-business QR codes must be created and printed first (see Go-live plan).

## Phase 8: Owner menu + brand update (planned, nothing built yet)
Source of truth: the owner's printed menu poster (2026-11-30). It replaces the HTML mockup for prices, tiers, inclusions, promo and branding. The old "Owner confirmation list" items on tiers, inclusions, Hero claims and the 4+1 promo are superseded by this phase.

### Decided
- [x] Four menus (poster prices): PHP 199 Pork / 299 Pork and Chicken / 379 Pork, Chicken and Beef / 499 All Beef. 379 and 499 replace the old 399.
- [x] Sides per poster: all tiers refill lettuce, rice and side dishes. 199 and 299: cheese 1 serving. 299 also: enoki 1 serving. 379 and 499: cheese and enoki refillable.
- [x] Side dishes (9): Tofu, Pipino, Kimchi, Fishcake, Potato Marble, Corn, Sweet Banana, Atchara, Japchae. Hero says "6+ Sides".
- [x] Remove the "No Timer" claim.
- [x] Brand name is "SAMGYUPBOB" only. No "Unlimited" or "Unli" in the name: page title, header, footer, JSON-LD name, OG image, logo, alt text.
- [x] Nothing Korean: no Hangul, no Korean font, no Korean labels, and no "Korean", "K-BBQ" or "Korean BBQ" wording anywhere (copy, SEO title/description, JSON-LD, alt text, OG image). Kimchi and Japchae stay only as side dish names the owner listed. (code is clean; only the logo image keeps it, per owner)
- [x] Logo: use the poster logo exactly as is (owner decision 2026-11-30), including its "UNLIMITED" line and red Hangul stamp. This is the only place they appear; all site text, alt text, JSON-LD and OG text say SAMGYUPBOB only.
- [x] Promo: 50% off for the first 50 customers replaces Barkada 4+1. (copy has no dates or scope until the owner confirms)
- [x] Loyalty card: 100 cards, 12 stamps, rewards on stamp 6 and stamp 12. (site card is a labeled preview; reward text unconfirmed)
- [ ] Theme aligned to the poster.

### Remove (not on the poster, unverified)
Iced tea; USDA Beef Belly, bulgogi, enoki rolls; cheesy corn dip; steamed egg; honey butter / yangnyeom / garlic soy flavor names; ssamjang and dips card; "No hidden service charge"; "8+ Sides"; "No Timer"; Barkada 4+1 and "Opening Treat" wording.

### Work items by file
- [x] tier-data.ts / lib/site-data.ts: 4 tiers, poster names, prices, side rules. Tier type 199|299|379|499.
- [x] TierExplorer.tsx: 4 tiers (tabs grid-cols-3 becomes 4 or 2x2). Layout like the poster: one row per tier with a big price badge, instead of 3 narrow cards in the 768px column.
- [x] BillEstimator.tsx: 4-tier dropdown; KEEP kids stepper at 50% off (kids 4ft and below) on all tiers; remove "No hidden service charge".
- [x] Banchan.tsx: rename section to Side Dishes; 9 cards from the list above; drop Steamed Egg, Cheesy Corn, Ssamjang; drop Korean-name labels; update nav link text in Header and MobileNav. (now SideDishes.tsx, carousel with placeholder descriptions)
- [x] Hero.tsx: remove Hangul badge, "unlimited Korean BBQ" copy, "No Timer", "8+ Sides". Stats: Starts PHP 199 / 6+ Sides / 4 Menus. Tagline "Eat All You Can!" is on the poster.
- [x] Header.tsx, Footer.tsx, MobileNav.tsx: remove Hangul, remove "UNLI"/"UNLIMITED" (brand reads SAMGYUPBOB), rename nav links to match (Menu, Side Dishes, Rewards, Location).
- [x] Logo.tsx: replace SVG with the owner logo via next/image (needs the file). (next/image, public/logo.png)
- [x] Loyalty.tsx: new promo copy, 50% off first 50 customers. Add a PROMO_ACTIVE flag in site-data so it can be switched off when the 50 are gone (the site cannot count customers).
- [x] StampCard.tsx: 12 stamps, rewards on 6 and 12, plain mark instead of Hangul stamp, wording per owner answers.
- [x] reservation.ts / ReservationForm.tsx: tier options (4), PROMO_VALUE and the message text, remove Hangul badge.
- [x] BookingDialogs.tsx: remove Hangul badge in the drawer header.
- [x] layout.tsx: title "SAMGYUPBOB | Santa Rosa, Laguna"; description "Eat-all-you-can grilled pork, chicken and beef in Brgy. Dila, Santa Rosa, Laguna." (no Hangul, no "Unlimited", no "K-BBQ"); remove Noto_Sans_KR font; site.css: remove --font-kr.
- [x] JsonLd.tsx: name "Samgyupbob", priceRange PHP 199-499, servesCuisine "Grilled pork, chicken and beef" (no "Korean").
- [x] icon.svg + opengraph-image.tsx (2026-12-01): OG image uses the poster logo on cream with "Eat All You Can!" and the location; icon is a plain S mark (swap for a vector logo mark later).
- [x] Verify no Hangul left: grep for '\\u(A[C-F]|[B-C][0-9A-F]|D[0-7])[0-9A-F]{2}' and for raw Hangul characters in app, components, lib. (code clean 2026-11-30; logo image excluded)

### Theme (align to poster)
- [ ] Look: parchment cream background; dark brown brush-stroke price banners with cream numerals; caramel label bands; illustrated grill pans; ornate corner brackets; brush-script tagline.
- [x] Palette: sample exact colors from the poster file (eyedropper). Move the accent from terracotta red to brown and caramel; keep red only as a small beef accent. (sampled from the logo: #341410 brown, #B3602B caramel, #A6131D red stamp; token names still say terracotta/charcoal)
- [ ] Fonts: chunky rounded display for prices plus a brush script for the tagline; drop Outfit and Noto KR if replaced.
- [x] Contrast: caramel text on cream usually fails 4.5:1. Use dark brown for text, caramel for backgrounds. Re-run Lighthouse after (a11y was 100). (checked; Lighthouse mobile 100/100/100/100 after the palette change)
- [x] Re-check at 390px and 1280px. (emulated 390 and 768, no horizontal overflow; still worth a look on a real phone)

### Needed from owner / you
- [x] Logo file (transparent PNG or SVG), unedited. The screenshot is too small (about 436px wide) for header and OG use, so get the original from the owner. (got a PDF, exported a transparent PNG)
- [ ] Poster original (high-res) and permission to use its artwork; any food photos. Put in public/.

### Questions (answers change the copy)
- [x] RESOLVED: "Unli" is removed from the brand name only. Open: the poster price badges say "UNLI 199"; keep that menu wording or switch to "Eat All You Can" on the tier cards? Plan: use "Eat All You Can" so the word is gone from the site entirely, unless the owner wants it.
- [x] RESOLVED: nothing Korean anywhere. Open: Kimchi and Japchae are Korean dishes the owner listed; plan keeps them as plain side dish names with no Korean labels. Say if they should go.
- [ ] Loyalty: what are the rewards on stamp 6 and 12? How is a stamp earned (per visit or per spend)? Is the site card just an explainer of the physical card?
- [x] Promo: 50% off what (per head, all tiers, dine-in only)? Start and end date? Who decides when the first 50 are used up? (copy has no dates or scope until the owner confirms)
- [x] RESOLVED 2026-11-30: keep kids 50% off for now. Still not on the poster, so keep it on the owner confirmation list.
- [x] RESOLVED 2026-11-30: hours 4:00 PM-12:00 AM daily; address kept as is for now. Last-call time is tracked separately above as UNVERIFIED.

## Phase 8 progress (as of 2026-11-30)
Code is done on `marketing-site`. Built: 4 tiers from the poster, side dishes carousel, 12-stamp preview card, 50% first-50 promo behind PROMO_ACTIVE, hours 4:00 PM-12:00 AM with no last-call time, poster logo as an image, brown/caramel theme, Noto Sans KR removed.
Verified on a production build: tsc clean, next build passes, Lighthouse mobile 100/100/100/100 (LCP 1.0 s, CLS 0), desktop 100/100/100/100, no horizontal overflow at 390 or 768 px, page has no Hangul, "Unli", "K-BBQ", "Korean", last call, or 399. Nothing is merged or deployed.

Lighthouse after theme extras (2026-12-01, prod build, mobile): 99/100/100/100, LCP 1.1 s, FCP 1.1 s, TBT 110 ms, CLS 0. The 99 is performance (TBT, client hydration). Commits: 129a1c7, 7e22faa, 8b18736, 3b409c2.

Still open, code (optional polish):
- [x] Theme extras (2026-12-01): brush-script tagline (Caveat Brush), chunky price numerals (Lilita One), brush-edge price banners, corner brackets on the Menu heading. Phone check at 390px passed for 199, 299, 379 and 499.
- [ ] Illustrated grill pans: needs art from the owner (not started)
- [x] opengraph-image.tsx now has the logo; icon.svg is a plain S mark (done 2026-12-01)
- [ ] Real food photos via next/image, plus the poster original (high-res) and permission to use its artwork
- [x] Tofu icon: inline SVG (three cubes) replaces the white square (2026-12-01). Placeholder art; swap for real art when available.

Still open, you:
- [x] Messenger link opens on a phone (verified 2026-12-01)
- [ ] Booking form on a real phone (Messenger copies the message, opens the chat)
- [x] Refill regression on /r/<token>: invalid token, closed table, real order, status polling (done 2026-12-01 on LuxeSamG)
- [x] Looked at the tiers on a real phone (2026-12-01): ragged edge, gold bands, 379 and 499 numerals all fit. Rest of the page not re-checked after the theme work.
- [ ] Set SITE_URL in the hosting env to the new Samgyupbob subdomain (not created yet)
- [ ] Merge marketing-site and deploy (after the Go-live plan steps below)

Still open, owner must confirm (nothing here is verified):
- [ ] Refill last-call time: UNVERIFIED, owner confirmation required. Publish none.
- [ ] Hours 4:00 PM-12:00 AM daily and the address (kept as is)
- [ ] Kids 4ft and below at 50% off (kept for now, not on the poster)
- [ ] Promo: 50% off what (per head, all tiers, dine-in?), start and end date, who decides when the first 50 are used
- [ ] Loyalty: rewards on stamps 6 and 12, how a stamp is earned, whether the site card is only an explainer
- [ ] Side dish descriptions (placeholder wording), including what Potato Marble and Sweet Banana are
- [ ] Booking time slots (4:00 to 10:00 PM, the 10:00 PM slot was a guess)
- [ ] Keep "Eat All You Can" on tier cards instead of the poster's "UNLI"
- [ ] Hero stat "6+ Sides" (the poster lists 9 dishes)

## Refill app: test results and go-live plan (as of 2026-12-01)

### Decision
Keep testing and polishing on the test setup. The real Samgyupbob account is NOT created in FluxPoint yet. `refill.fluxpoint-os.com` is only a test host. A new subdomain for Samgyupbob will be made later.

### Refill test on LuxeSamG (test business, tables Table 1 and Tabble 2)
- [x] Real order: 1 new `refill_requests` row, went pending to sent in about 2 seconds, `claimed_by` filled, result 3 sent / 0 rejected.
- [x] Status polling: the page went pending to sent without a reload.
- [x] Closed table: submit from a stale open page is rejected by the server; no new row created.
- [x] Stale requests: the two pending Nov 28 requests were swept to `rejected` / `session_closed` when the POS came online, so old requests cannot replay into a new session.
- [x] Invalid token still shows "QR code not valid".
- [x] No test data left behind: both tables unoccupied, all sessions closed or cancelled.
- [x] Double-tap on Submit retested 2026-12-01: only one request is sent.
- [ ] Not confirmed: kitchen printer or display showed the refill.
- Note: refills were claimed by `3a3a164a...` on Nov 22 and by `28e1a4c9...` on Nov 30. Probably a different POS device or login; works either way. Confirm which device is the real one.

### Change made: closed table redirects to the website
- [x] `app/(refill)/r/[token]/page.tsx`: when the token is valid but the table has no open session, `redirect("/")` instead of the "table isn't open" notice. Tested locally, works.
- Invalid token keeps its "ask your server" message (decision: redirect closed tables only).
- Only affects page load. A page already open when the session closes still gets the server's rejection on submit (tested, intended).
- `redirect("/")` is correct because the marketing site and refill pages are the same app on one domain.
- [x] Committed on `marketing-site` (6dd7206).

### Go-live plan (do these when ready to launch; none done yet)
1. [ ] Create the new subdomain for Samgyupbob (DNS and hosting).
2. [ ] In the POS, create the real business named "Samgyupbob" (the name prints on receipts). Set up menu, packages, tables, staff and device login. How the POS creates accounts is not known here.
3. [ ] Generate tokens for the real tables (probably `scripts/make-qr.mjs`).
4. [ ] Hosting env: `BUSINESS_ID` = the real business ID (not LuxeSamG's `41b8f2b5-...`), `SITE_URL` = the new subdomain.
5. [ ] Smoke test with a real-business token: page loads, closed table redirects to the website, one refill goes through. Cancel the test session in the POS afterwards.
6. [ ] Print and place the new QR codes. Do not reuse LuxeSamG QR codes.
7. [ ] Merge `marketing-site` and deploy.

Security: a `/r/<token>` link is a live credential for that table. Fine to paste for LuxeSamG, but do not share real-business links.