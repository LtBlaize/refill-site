# SAMGYUPBOB: WEBSITE REDESIGN ROADMAP (RECONCILED)

**Project:** Samgyupbob marketing website, poster-aligned editorial redesign
**Branch:** `marketing-site` (nothing merged or deployed yet)
**Stack:** Next.js 15 App Router + Tailwind CSS v4 + existing Supabase refill app
**Implementation:** Claude Code
**Reference:** `index.html` poster-aligned prototype (visual reference only; where it conflicts with this file, this file wins)

This file replaces `samgyupbob_website_redesign_roadmap.md`. It merges that redesign plan with the decisions already made in `site-conversion-roadmap.md`. Read section 1 first. Every rule there overrides anything below it and anything in the prototype.

---

# 1. RESOLVED DECISIONS (these override everything else)

## 1.1 Brand text: `UNLIMITED`, `UNLI`, `삼겹살` live ONLY inside the logo image

- The approved poster logo image (`public/logo.png`) is the **only** place `UNLIMITED`, `UNLI` and the red Hangul `삼겹살` stamp may appear. Use it exactly as supplied. Do not redraw, recolor, crop or recreate it.
- Everywhere else the brand text is **SAMGYUPBOB** and nothing more: page title, header, footer, JSON-LD `name`, OG text, `alt` text, button copy, nav labels.
- No live HTML/CSS text or badge of `UNLIMITED`, `UNLI` or Hangul. No `삼겹살` badge in the hero.
- No `Noto_Sans_KR` (or any Korean font) load. No `--font-kr` token.
- No "Korean", "K-BBQ" or "Korean BBQ" wording anywhere in copy, SEO, JSON-LD, alt text, code comments, class names or file names.
- Price badges and tabs read `₱199`, `₱299`, `₱379`, `₱499` with the menu name. Do not write `UNLI 199`. Where "unlimited" would have gone, use "Refillable" or "Eat All You Can!" (the tagline is on the poster).
- Logo `alt` text: `Samgyupbob`.
- Kimchi and Japchae stay only as plain side dish names the owner listed, with no Korean labels.

## 1.2 Lattice corner ornaments

- Keep the subtle geometric corner line-art as **unlabeled decorative framing**.
- Every lattice SVG: `aria-hidden="true"`, `focusable="false"`, no text, no `<title>`.
- Name the asset `lattice-corner.svg`. No "korean" in file names, class names, comments or copy.

## 1.3 Other resolved conflicts

| # | Topic | Decision |
|---|---|---|
| 1 | Messenger destination | `https://m.me/61596572079097`, read from `lib/contact.ts`. Single source of truth. Never `m.me/samgyupbob`. SMS stays off (`smsNumber` empty). |
| 2 | Fonts | Keep the existing setup: **Lilita One** (price numerals), **Caveat Brush** (tagline), plus the current display and body fonts (Outfit, Plus Jakarta Sans). **Do not add** Fraunces, Caveat or any new font family. Do not load extra font files. |
| 3 | Reservation time slots | Keep the existing slots in `lib/reservation.ts`. Do **not** add an 11:00 PM slot. The 10:00 PM slot was a guess and stays on the owner list. No last-call time is published anywhere. |
| 4 | Address and kids' discount | Read the address string from `lib/site-data.ts`. Never hardcode it in a component. Address and "Kids 4ft and below, 50% off" both stay on the owner confirmation list (section 9). |
| 5 | Loyalty card back copy | Honest placeholder: `In-store reward — details confirmed at restaurant`. Do not claim "owner-approved" rewards. Do not state how a stamp is earned (per visit or per spend is unconfirmed). Card container gets `touch-action: pan-y`. |
| 6 | Staging reality | Phase 0 is nearly done. Phases 3-9 proceed with clearly marked staging placeholders until real photos and brush SVGs arrive in Phase 2. |
| 7 | Promo wording | `50% off for the First 50 Customers`. No dates, no scope, no "Opening Offer" or "Opening Treat" tag (not on the poster). Keep the `PROMO_ACTIVE` flag in `lib/site-data.ts`. |
| 8 | Messenger prefill | Messenger cannot prefill text. Every "Messenger" action **copies the message to the clipboard, then opens the chat**. Never claim the message was pre-filled. |
| 9 | Hero stats | `Starts at ₱199` / `4 Menus` / `9 Side Dishes` (the poster lists 9). Owner still confirms. |
| 10 | Palette | Adopt the prototype tokens in section 3, mapped onto the existing token names where that avoids a rename sweep. Re-run contrast checks and Lighthouse after. Caramel is for backgrounds and large display text only; body text on parchment uses brown. |

## 1.4 Never regress (already built and verified)

- Refill app: `/r/[token]` URLs, validation, ordering, status polling, API routes. Closed table redirects to `/` (commit `6dd7206`). Invalid token keeps "QR code not valid". `/r/*` stays `noindex`.
- Route groups: `app/(site)/` and `app/(refill)/` keep separate root layouts. Site CSS never loads on refill pages.
- iOS date field fix in `ReservationForm.tsx` and `site.css`: `min-w-0` on the field wrappers, `h-11` on all fields, and the `input[type="date"]` appearance rules. Keep these through any restyle.
- Local-date "today" default (not UTC), past dates blocked, one shared `ReservationForm`, reusable `Modal` (ESC, focus trap, scroll lock).
- Bill math: kids 4ft and below at 50% off, on all four tiers.
- `robots.ts`, `LocalBusiness` JSON-LD, canonical and OG tags via `SITE_URL`.
- Lighthouse baseline: 99/100/100/100 mobile (99 is performance: TBT from hydration).

---

# 2. PROJECT OBJECTIVE

Turn the current site into a distinctive, art-directed restaurant site that translates the approved poster into a fast, responsive experience.

The site must:

1. Make real food and the poster branding the main visual attraction.
2. Present the four menus (₱199 / ₱299 / ₱379 / ₱499) with a clear `RESTRICTIONS:` vs `UPGRADES:` comparison.
3. Make Messenger reservation inquiries honest, clear and effortless.
4. Cut SaaS-style cards, pills, borders and decorative UI.
5. Improve mobile browsing with compact selector tabs and less scrolling.
6. Preserve all working functionality and the QR refill system.
7. Keep accessibility, SEO, performance and responsive behavior.

**Non-negotiable:** this is a design and UX project. Do not rewrite backend logic, Supabase queries, API contracts or pricing logic.

---

# 3. DESIGN DIRECTION AND TOKENS

**Direction:** poster-aligned editorial restaurant design. Real food photography, dry-brush ink accents, hairline rules, warm parchment paper, restrained corner ornaments.

| Element | Token |
|---|---|
| Parchment (background) | `#F5ECE0` (light `#FAF4EB`, deep `#EADBC8`) |
| Charcoal brown (ink) | `#2D150E` (soft `#4E2A1E`, muted `#7A5648`) |
| Caramel (accent) | `#C18852` (dark `#9D6735`, tint `#E7D1B8`) |
| Crimson (small accent, focus, CTA) | `#A6131D` (dark `#820E16`, tint `#F3D8D6`) |
| Display numerals | Lilita One |
| Tagline script | Caveat Brush |
| Headings and body | existing Outfit and Plus Jakarta Sans |
| Hairlines | `1px solid rgb(45 21 14 / 0.16)` |
| Focus | `outline: 2px solid #A6131D` |
| Wordmark | the logo image only (see 1.1) |

**Avoid:** rounded SaaS cards everywhere, many pill labels, identical repeated layouts, heavy borders or shadows, generic gradients, random icons, generic marketing copy, stock photos presented as real dishes.

**Prefer:** large editorial headings with brush-stroke price badges, strong food compositions, natural spacing, varied section layouts, strong contrast between prices and supporting text.

---

# 4. PHASES

Work phase by phase. Verify, then commit, then move on.

## Phase 0: Baseline (nearly done)

- [x] Branch is `marketing-site`
- [x] `npm run build` passes (strict TS)
- [x] Lighthouse recorded (99/100/100/100)
- [x] Refill regression passed on the LuxeSamG test account (2026-12-01)
- [ ] Commit the iOS date-field fix as a checkpoint: `git add -A; git commit -m "fix: iOS date input overflow in reservation form"`
- [ ] Baseline screenshots at 390px and 1280px
- [ ] Record routes, components and env vars (`SITE_URL`, `BUSINESS_ID`, Supabase keys) in a short note
- [ ] Confirm the working tree is clean

**Commit:** `chore: establish website redesign baseline`

## Phase 1: Tokens and utilities in `site.css`

- [x] Palette and fonts chosen (see section 3)
- [ ] Port palette into `@theme` in `app/(site)/site.css`
- [ ] Add a subtle paper-grain texture (CSS only, no image request)
- [ ] Add hairline utilities and brush-stroke utilities
- [ ] Button variants: crimson primary (Reserve), brown secondary, hairline tertiary
- [ ] Image ratio and circular skillet frame utilities
- [ ] Content widths: `max-w-6xl` desktop, comfortable mobile gutters
- [ ] Visible focus states
- [ ] Contrast check on every text/background pair before moving on

**Commit:** `design: establish Samgyupbob poster visual identity`

## Phase 2: Photography and brush assets (blocked on owner and artwork)

Brand vectors in `public/images/branding/`:

- [ ] `brush-banner-dark.svg` for the "Eat All You Can!" banner
- [ ] `brush-price-dark.svg` for price badges
- [ ] `brush-label-caramel.svg` for meat labels
- [ ] `brush-pill-dark.svg` for the side dishes heading and the RESTRICTIONS / UPGRADES tags
- [ ] `lattice-corner.svg` (decorative, see 1.2)
- [x] Logo: `public/logo.png` (transparent PNG exported from the owner's PDF). Replace only if the owner supplies a higher-resolution original.

Photos in `public/images/` (all via `next/image`, meaningful `alt`, no Hangul or UNLI in alt text):

- [ ] `hero/`: meat cooking on a tabletop grill with lettuce and sides
- [ ] `menus/`: the four menu platters
- [ ] `sides/`: the nine side dishes
- [ ] `restaurant/`: interior, grill setup, optional exterior

Standards: warm consistent lighting, natural colors, optimized sizes, no broken or oversized images.

**Staging rule until real photos arrive:** use neutral placeholder blocks in the final aspect ratios, each visibly labeled "Placeholder photo". Do not use stock photos as if they were Samgyupbob dishes. Remove every label as real photos land.

**Commit:** `assets: add Samgyupbob photography and vector brush branding`

## Phase 3: Header and navigation

Desktop:

- [ ] Logo image (not a rebuilt wordmark) at a compact height
- [ ] Links: `Menu`, `Bill Estimator`, `Side Dishes`, `Rewards`, `Location`
- [ ] Hours from `lib/site-data.ts` (`Daily 4:00 PM – 12:00 AM`) shown subtly beside a crimson `Reserve` button
- [ ] `bg-parchment/95 backdrop-blur-md` header

Mobile:

- [ ] Compact header (about `h-16`) so the hero image and tagline stay above the fold
- [ ] Sticky bottom nav: `Menu`, `Estimate`, `Sides`, `Reserve`
- [ ] Respect `env(safe-area-inset-bottom)`
- [ ] Accessible labels and comfortable tap targets

**Files:** `Header.tsx`, `MobileNav.tsx`, `Logo.tsx`
**Commit:** `design: redesign Samgyupbob navigation`

## Phase 4: Hero

- [ ] Lattice corner ornaments (top-left, bottom-right), `aria-hidden`
- [ ] Location line: `Brgy. Dila, Santa Rosa, Laguna` (from `site-data.ts`). No Hangul stamp.
- [ ] Logo image plus the dark brush banner reading **Eat All You Can!**
- [ ] Left text column, right a `4:5` (desktop) / `4:3` (mobile) grill photo (placeholder until Phase 2)
- [ ] Primary action `See the 4 Menus`, secondary `Reserve via Messenger`
- [ ] Facts strip: `Starts at ₱199` / `4 Menus` / `9 Side Dishes`

**Files:** `Hero.tsx`, `site.css`
**Commit:** `design: rebuild poster-aligned editorial hero`

## Phase 5: Menus

Poster menu data (stays in `lib/site-data.ts`; do not change values):

| Menu | Price per person | Tag | Inclusions |
|---|---|---|---|
| Pork | ₱199 | `RESTRICTIONS:` | Lettuce and rice refills; side dish refills; cheese, 1 serving |
| Pork and Chicken | ₱299 | `RESTRICTIONS:` | Lettuce and rice refills; side dish refills; cheese, 1 serving; enoki, 1 serving |
| Pork, Chicken and Beef | ₱379 | `UPGRADES:` | Lettuce and rice refills; side dish refills; **cheese refills**; **enoki refills** |
| All Beef | ₱499 | `UPGRADES:` | Lettuce and rice refills; side dish refills; **cheese refills**; **enoki refills** |

Layout:

- [ ] **Desktop (`lg:grid-cols-12`):** poster-style row ledger on the left (circular skillet photo, brush price badge, tag and list per row) with a sticky active-menu spotlight on the right
- [ ] **Mobile and tablet:** four compact tabs (`₱199`, `₱299`, `₱379`, `₱499`) above one focused detail panel; no four stacked cards
- [ ] Selection stays synchronized with the Bill Estimator and the reservation forms
- [ ] Tab keyboard support (arrow keys), `role="tablist"` semantics
- [ ] Layout fits the 4 tiers without wrapping pills

**Files:** `TierExplorer.tsx`, `lib/site-data.ts`, booking components
**Commit:** `design: redesign menu and package comparison`

## Phase 6: Group bill estimator

- [ ] Horizontal editorial strip: menu dropdown plus two steppers (`Adults (Regular Rate)`, `Kids 4ft & Below (50% Off)`)
- [ ] Bidirectional sync with the active menu in `TierExplorer`
- [ ] Itemized line, e.g. `4 Adults × ₱199 = ₱796`, and a prominent crimson total
- [ ] `Reserve This Group →` passes menu, adults and kids into the reservation flow
- [ ] No "No hidden service charge" claim (unverified)

Verify: one adult; many adults; one kid; many kids (50% math); never zero total guests; all four tiers.

**File:** `BillEstimator.tsx`
**Commit:** `design: refine group bill estimator`

## Phase 7: Nine side dishes

Approved list, in order: `01` Tofu, `02` Pipino, `03` Kimchi, `04` Fishcake, `05` Potato Marble, `06` Corn, `07` Sweet Banana, `08` Atchara, `09` Japchae.

- [ ] Heading with a dark brush pill: `Side Dishes • Refillable with every menu`
- [ ] Mobile and tablet: horizontal snap-scroll strip with keyboard-accessible previous/next buttons
- [ ] Desktop: 3×3 grid, `4:3` photos, `01`-`09` index tags
- [ ] No invented descriptions. Keep the existing placeholder wording marked as placeholder until the owner supplies real text.
- [ ] No emojis

**File:** `SideDishes.tsx`
**Commit:** `design: redesign side dish presentation`

## Phase 8: Promo and loyalty card

### 8.1 Promo banner

- [ ] Dark brown banner, lattice corner (`aria-hidden`), tag reading `First 50 Customers`
- [ ] Headline: **50% off for the First 50 Customers**
- [ ] `Inquire via Messenger` copies a short inquiry note to the clipboard, then opens the chat
- [ ] Gated by `PROMO_ACTIVE`. No dates, no scope, no per-head or dine-in claims.

### 8.2 Interactive 3D loyalty card preview

A clearly labeled in-store card preview: 100 physical cards, 12 stamps, rewards at stamp 6 and stamp 12. Not an online tracker.

Materiality:

- [ ] Layered edges so it reads as thick laminated cardstock
- [ ] Subtle laminate grain, slightly rounded corners
- [ ] `perspective` around 1100px, soft ambient shadow that shifts with tilt
- [ ] Specular glare layer following `rotateX` / `rotateY` (`--glare-x`, `--glare-y`, `--glare-opacity`, updated via `requestAnimationFrame`); glare layer is `aria-hidden`

Controls:

| Input | Behavior |
|---|---|
| Mouse hover | Gentle tilt toward cursor plus glare shift |
| Pointer drag | Rotate (`rotateY` horizontal, `rotateX` vertical, clamped) |
| Touch drag | Smooth rotation without blocking vertical page scroll (`touch-action: pan-y` on the container) |
| Double-click / double-tap | Flip 180° |
| `Flip Card` button | Toggle front/back (accessible, keyboard operable) |
| `Reset View` button | Return to resting angle |

Front:

- [ ] Logo image (the only place the wordmark/stamp appears), no live Hangul
- [ ] Title `12-Stamp Suki Card` and `In-Store Card Preview`
- [ ] Twelve numbered positions, stamps 6 and 12 highlighted. Non-clickable, so it is never mistaken for a working tracker.
- [ ] Lattice corner ornament, `aria-hidden`

Back (`rotateY(180deg)`, `backface-visibility: hidden`):

- [ ] Stamp 6 and Stamp 12 rows with the placeholder `In-store reward — details confirmed at restaurant`
- [ ] Short note: physical card issued at the restaurant (100 cards). Do not state how stamps are earned.

Technical:

- [ ] Pure CSS 3D (`transform-style: preserve-3d`, `backface-visibility: hidden`) and React Pointer Events. No animation libraries.
- [ ] `prefers-reduced-motion`: disable tilt and glare animation, keep the instant Front/Back toggle working
- [ ] Check performance impact; Lighthouse performance should stay near 99

**Files:** `Loyalty.tsx`, `StampCard.tsx`, `lib/site-data.ts`
**Commit:** `design: implement interactive 3D loyalty card and promo banner`

## Phase 9: Location and honest Messenger inquiry

Location:

- [ ] Dining photo (placeholder until Phase 2) beside the address from `lib/site-data.ts`
- [ ] Hours from `lib/site-data.ts` (`4:00 PM – 12:00 AM Daily`); no last-call time
- [ ] `Google Maps ↗` and `Message Us ↗` (the latter to `https://m.me/61596572079097` via `lib/contact.ts`)

Messenger flow:

- [ ] Inline form and modal/drawer share one `ReservationForm` and stay in sync
- [ ] Live message preview that updates as the guest types name, date, time, menu, adults, kids (4ft and below) and optional notes
- [ ] Time slots exactly as in `lib/reservation.ts` (no new 11:00 PM slot)
- [ ] `Copy & Open Messenger` copies the message, opens the chat, and shows two honest steps: paste and send in Messenger, then wait for staff to reply to confirm
- [ ] No fake reference numbers. Wording stays "not reserved yet" until staff replies.

**Files:** `Location.tsx`, `ReservationForm.tsx`, `BookingDialogs.tsx`, `reservation.ts`, `lib/contact.ts`
**Commit:** `design: improve location and reservation conversion`

## Phase 10: Responsive verification

Zero horizontal overflow, legible type, clean spacing at:

- [ ] Mobile: 360, 390, 430 (bottom nav safe area, compact menu tabs, card touch drag and flip)
- [ ] Tablet: 768, 820, 1024 (grid wrapping, estimator controls)
- [ ] Desktop: 1280, 1440, 1920 (menu ledger and sticky spotlight)
- [ ] Re-check the iOS date/time row in the booking drawer on a real iPhone

**Commit:** `design: complete responsive website redesign`

## Phase 11: Accessibility, SEO, performance

- [ ] Heading hierarchy `h1` to `h3`; contrast on parchment/brown/caramel pairs (caramel never used for small body text)
- [ ] Descriptive `alt` on photos; `aria-hidden` on lattice and glare layers
- [ ] Keyboard access: tabs, steppers, side-dish controls, card Flip/Reset, modal (ESC and focus management)
- [ ] `prefers-reduced-motion` honored (card, smooth scroll)
- [ ] JSON-LD: name `Samgyupbob`, `servesCuisine` "Grilled pork, chicken and beef", `priceRange` PHP 199-499, hours 16:00 to 24:00 (no last call), address from `site-data.ts`
- [ ] `/` indexable; `/r/*` and `/api/` stay blocked and `noindex`
- [ ] Lighthouse targets: Performance 95+ (currently 99), Accessibility 100, Best Practices 100, SEO 100

**Commit:** `quality: optimize accessibility seo and performance`

## Phase 12: Full regression

- [ ] Marketing: menu tabs and rows, estimator math, side dish scroll, promo inquiry, card tilt/drag/flip/reset, Messenger copy and open
- [ ] Refill app: `/r/[token]`, open and closed table states, order submission, double-tap guard, kitchen order creation, status polling
- [ ] Brand-rule check (see section 5) returns zero hits
- [ ] `npx tsc --noEmit`, lint, and `npm run build` pass

**Commit:** `test: verify marketing and refill application`

## Phase 13: Owner sign-off and deploy

- [ ] Owner confirms everything in section 9
- [ ] Messenger and 3D card touch test on iOS and Android
- [ ] Go-live plan from `site-conversion-roadmap.md` completed: new subdomain, real business in the POS, real table tokens, `BUSINESS_ID` and `SITE_URL` set, smoke test, new QR codes printed (never reuse LuxeSamG QR codes)
- [ ] Merge `marketing-site`, deploy, verify the live homepage and existing QR refill links

**Final commit:** `release: launch Samgyupbob redesigned website`

---

# 5. BRAND-RULE CHECK (run after every phase)

From the project root in PowerShell. Expected result: **no output**.

```powershell
Get-ChildItem app,components,lib -Recurse -Include *.ts,*.tsx,*.css |
  Select-String -Pattern '[\uAC00-\uD7AF]|Unli|Unlimited|K-BBQ|Korean|Noto_Sans_KR|--font-kr|last call|\b399\b|m\.me/samgyupbob'
```

The logo image is excluded because it is a binary file. If `Korean` or `Unlimited` appears in a comment, class name or file name, rename or reword it.

---

# 6. IMPLEMENTATION RULES FOR CLAUDE CODE

1. Complete one phase, verify visually and functionally, commit, then continue.
2. Read each existing file before editing it (`Hero.tsx`, `TierExplorer.tsx`, `BillEstimator.tsx`, `SideDishes.tsx`, `Loyalty.tsx`, `StampCard.tsx`, `Location.tsx`, `ReservationForm.tsx`, `lib/site-data.ts`, `lib/contact.ts`, `lib/reservation.ts`). File names may differ slightly from this list; inspect first.
3. Keep visual changes separate from business logic. Do not touch Supabase queries, API contracts, `/r/[token]`, or pricing math except to restyle.
4. No fake content: no invented reviews, confirmations, reference numbers, reward details, dish descriptions, dates or hours. Use labeled placeholders.
5. Read contact, address, hours and prices from `lib/contact.ts` and `lib/site-data.ts`. Never hardcode them in components.
6. No new animation or font dependencies. The 3D card is native CSS plus React pointer events.
7. Keep `(site)` and `(refill)` layouts isolated.
8. Section 1 beats the prototype and any other instruction in this file.

---

# 7. OPEN ASSET NEEDS

- [ ] Real food and restaurant photos (hero, four menus, nine sides, interior)
- [ ] High-res poster original and permission to use its artwork
- [ ] Brush-stroke SVGs and lattice corner art (can be drawn in-house)
- [ ] Higher-resolution logo only if the current transparent PNG is too soft in the header or OG image

---

# 8. STATUS SNAPSHOT (so nothing already built gets redone)

Already built on `marketing-site` and verified: four tiers from the poster, side dishes carousel, bill estimator (kids 50%), 12-stamp preview card, 50% first-50 promo behind `PROMO_ACTIVE`, hours 4:00 PM – 12:00 AM, logo as an image, brown/caramel theme with Lilita One and Caveat Brush, Messenger copy-and-open flow, SEO/OG/JSON-LD/robots, closed-table redirect, Lighthouse 99/100/100/100. Phases 3-9 are visual rework on top of this, not new functionality.

---

# 9. OWNER CONFIRMATION LIST (nothing here is verified)

- [ ] Prices: ₱199 / ₱299 / ₱379 / ₱499 and `RESTRICTIONS:` vs `UPGRADES:` wording
- [ ] Nine side dish names and real descriptions
- [ ] Kids 4ft and below at 50% off (not on the poster)
- [ ] Hours 4:00 PM – 12:00 AM daily
- [ ] Address (currently kept as in `site-data.ts`)
- [ ] Refill last-call time: UNVERIFIED. Publish none. Do not assume 11:00 PM.
- [ ] Booking time slots (the 10:00 PM slot was a guess)
- [ ] Promo: 50% off what (per head, all tiers, dine-in), start and end dates, who decides when the 50 are used up
- [ ] Loyalty: rewards at stamps 6 and 12, how a stamp is earned, whether the site card is only an explainer
- [ ] "Eat All You Can" wording on tier cards instead of the poster's "UNLI"
- [ ] Hero stat "9 Side Dishes"
- [ ] Permission to use the poster artwork and real photos
- [ ] Marketing subdomain (not created yet; `refill.fluxpoint-os.com` is the test host only)
