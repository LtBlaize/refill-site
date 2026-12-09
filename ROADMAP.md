# SAMGYUPBOB Redesign Roadmap

Target: https://samgyupbob.fluxpoint-os.com (Next.js, visual-only redesign)
Rule: CHANGE HOW IT LOOKS. DO NOT CHANGE WHAT IT SAYS OR HOW IT WORKS.

Status key: [ ] todo  [~] in progress  [x] done  [!] blocked

Last updated: 2026-12-09

---

## Findings from the live site (source of truth)

The concept HTML contains placeholder content that CONFLICTS with production. None of it may be carried over.

| Item | Live site (keep) | Concept (discard) |
|---|---|---|
| Menus / prices | 4 menus: 199, 299, 379, 499 (Pork / Pork and Chicken / Pork, Chicken and Beef / All Meat) | 3 tiers: 299, 399, 499 |
| Hours | 4:00 PM-12:00 AM daily | 11:00 AM-11:00 PM |
| Location | 364 National Highway 1, Brgy. Dila, Santa Rosa, Laguna | "Search SAMGYUPBOB on Maps" |
| Reservation | Form builds a Messenger message, copied for the guest; "Continue to Messenger" | Fake "Grill Pass" modal |
| Side dishes | 9: Tofu, Pipino, Kimchi, Fishcake, Potato Marble, Corn, Sweet Banana, Atchara, Japchae | 6 invented dishes |
| Rewards | 12-Stamp Suki Card, rewards at stamp 6 and 12; join link to crm.fluxpoint-os.com/join/samgyupbob | 10-stamp "Grill Club" |
| Promo | First 50 Customer, Grand Opening Promo, 50% OFF | Kids 50% off copy |
| Extra feature | Group Bill Estimator (adults + kids 4ft & below at 50%) | none |
| Hero headline | "Eat All You Can!" | "Your Grill. Your Rules..." |

Concept elements that ARE reusable (visual only): dark/cream section rhythm, Anton + Plus Jakarta Sans type pairing, asymmetric editorial layouts, sharp-corner buttons, hero lighting/smoke, side-dish carousel styling, 3D card flip styling, asset-swap pattern.

---

## Repo map (from INVENTORY.txt, 2026-12-09)

Next.js 15 + React 19 + Tailwind 4 + TypeScript + Supabase. No next.config file (so only local images, no remote image hosts).

| Area | Files | Rule |
|---|---|---|
| Homepage styles | `app/(site)/site.css`, `app/(site)/layout.tsx`, `app/(site)/page.tsx` | EDIT (fonts, tokens, layout) |
| Header / nav / footer / logo | `Header`, `MobileNav`, `Footer`, `Logo`, `LatticeCorner` in `components/site/` | EDIT presentation only |
| Hero | `Hero.tsx` | EDIT presentation only |
| Menu tiers | `TierExplorer.tsx` (client), data in `lib/tier-data.ts` | EDIT component; data file = wording lock |
| Estimator | `BillEstimator.tsx` (client) | EDIT styles only; keep math untouched |
| Side dishes | `SideDishes.tsx` (client), `lib/site-data.ts` | EDIT component; data = wording lock |
| Promo | `Promos.tsx`, `lib/promos.ts` (uses Supabase) | EDIT `Promos.tsx` only; `lib/promos.ts` PROTECTED |
| Rewards | `Loyalty.tsx`, `LoyaltyCard3D.tsx`, `StampCard.tsx` | EDIT presentation; keep drag/flip behavior |
| Location | `Location.tsx`, `lib/contact.ts` | EDIT component; contact data = wording lock |
| Reservation | `ReservationForm.tsx`, `BookingDialogs.tsx`, `BookingProvider.tsx`, `BookButton.tsx`, `Modal.tsx`, `booking-context.ts`, `lib/reservation.ts` | EDIT styles only; `lib/reservation.ts` PROTECTED |
| Images | `Photo.tsx`, `lib/photos.ts`, `public/images/{branding,hero,menus,restaurant,sides}/` | EDIT (image pipeline already exists) |
| QR refill flow | `app/(refill)/**`, `app/api/refill/**`, `lib/refill.ts`, `lib/supabase.ts` | PROTECTED, out of scope |
| Scripts | `scripts/make-qr.mjs`, `regress-check.mjs`, `regress-inspect.mjs` | PROTECTED, do NOT run until reviewed |

Enforced by `sgb guard` and `sgb apply`: protected paths always fail; wording files fail unless `-allowcontent`.

---

## Design direction (decisions, 2026-12-09)

The live site already has an art-directed "poster" identity (parchment, brown, caramel, crimson; Caveat Brush banner; brush edges; lattice corners; the real logo). The redesign builds on it and does NOT swap in the concept's charcoal + orange.

| Decision | Choice |
|---|---|
| Brand colors | Keep parchment / brown / caramel / crimson. Add deeper "ember" browns for dark sections. Crimson stays the Reserve button color. Caramel is the accent on dark. |
| Fonts | Anton for headings and prices, Plus Jakarta Sans for body, Caveat Brush for script accents. Outfit and Lilita One dropped. Playfair Display from the concept is not used (no existing words need an italic accent). |
| Case | Headings and buttons are uppercase through CSS only. The words in the page do not change. |
| Corners | Sharp (2px) on buttons. Existing rounded elements (card image faces, mobile nav) are left alone. |
| Section rhythm | Alternate parchment and ember (dark) sections, full-width backgrounds, from Phase 2-3. |
| Photography | Large and prominent. Needs real or approved temporary photos, see open question 5. Slots already exist in `lib/photos.ts`. |
| Motion | CSS-only scroll reveal, no new JavaScript, off for reduced motion. The concept's smoke canvas is skipped for now. |
| Not used from the concept | Its copy, prices, hours, 6 invented side dishes, 10-stamp card, fake Grill Pass modal, "How To Grill" section, "Experience" section. None exist on the live site. |

---

## Phase 0 - Setup and baseline
- [~] Get repo access (local repo C:\Code\refill-site, Next.js 15.5.29, .env.local present; I can only see it through `sgb inventory` output)
- [x] Create branch `redesign/visual-only` (never main)
- [x] Inventory routes, components, content sources, event handlers (run `sgb inventory`, attach INVENTORY.txt)
- [x] List backend touchpoints (CRM join link, Messenger link, any API routes) and mark untouchable (see Repo map; enforced by `sgb guard`)
- [x] Save content lock file (`content-lock.txt`) from the live site (63 strings, verified against live site)
- [x] Run `sgb baseline` (build + lint + content check on untouched code) - type check clean, build clean, 63/63 locked strings on the live site
- [ ] Screenshot baseline at 375 / 768 / 1280 px

## Phase 1 - Design system
- [x] Color tokens from existing brand colors (brand palette kept; added ember / ember-deep / ember-raised dark tones) - in phase1.zip, awaiting your visual check
- [x] Fonts: Anton (display + prices), Plus Jakarta Sans (body), Caveat Brush (script accent) via next/font; Outfit and Lilita One removed - in phase1.zip, awaiting your visual check (check the peso sign renders)
- [x] Button and focus styles (sharp corners, 44px targets, dark-surface focus ring, uppercase labels via CSS only) - in phase1.zip, awaiting your visual check
- [ ] Type scale and spacing scale (applied per component in Phases 2-8)
- [~] Reveal motion utility (CSS-only, no JavaScript) + reduced-motion rule - utility defined, used from Phase 3 on

## Phase 2 - Shell
- [x] Header with original logo asset, original nav labels (Menu, Estimator, Side Dishes, Rewards, Location), Reserve button - in phase2.zip, awaiting your visual check (parchment header kept so the logo stays readable; hairline became a 2px brown rule; nav is uppercase with a crimson underline on hover)
- [x] Mobile navigation - in phase2.zip, awaiting your visual check. The live site has a bottom bar, not a drawer, so I restyled the bar (dark ember, sharp corners, crimson Reserve). Adding a drawer would mean new JavaScript and new links, so it is skipped.
- [x] Footer with original text - in phase2.zip, awaiting your visual check (full-width dark section, same two text lines; moved out of <main> in page.tsx; page bottom padding moved from layout.tsx into the footer)

## Phase 3 - Hero
- [x] "Eat All You Can!" hero, original copy, original CTAs ("See the 4 Menus", "Reserve via Messenger")
- [ ] Original stats (Starts at 199, 4 Menus, 9 Side Dishes) and hours chip
- [ ] Food photo slot + lighting treatment

## Phase 4 - Menu ("Choose Your Menu")
- [x] Redesign price selector for 199 / 299 / 379 / 499
- [x] Per-menu card with original Restrictions / Upgrades lists
- [x] "Reserve this menu" keeps existing behavior (preselects menu)

## Phase 5 - Group Bill Estimator
- [x] Restyle only; keep calculation logic untouched
- [ ] Verify totals match the live site for sample inputs

## Phase 6 - Side Dishes
- [x] Carousel / gallery for the 9 original dishes, numbered 01-09
- [x] Prev / next controls, swipe on mobile

## Phase 7 - Rewards and promo
- [ ] Grand Opening Promo block (First 50 Customer, 50% OFF, Inquire via Messenger)
- [x] 12-Stamp Suki Card section, original disclaimer text
- [ ] Card front/back images with existing drag-rotate and Flip / Reset behavior
- [ ] "Join and get a welcome voucher" link unchanged

## Phase 8 - Location, hours and reservation form
- [x] Address, hours, Google Maps and Message Us links unchanged
- [x] Restyle the reservation form; all fields, options and validation unchanged
- [x] Message preview and "Continue to Messenger" behavior unchanged

## Phase 9 - Imagery pipeline
- [ ] Use existing `Photo.tsx` + `lib/photos.ts` + `public/images/*` folders (no new asset system)
- [ ] Replace "Placeholder photo" slots with art-directed images
- [ ] Folder layout documented so real restaurant photos can be dropped in

## Phase 10 - Responsive and accessibility QA
- [ ] No horizontal overflow at 320-1920 px
- [ ] Touch targets 44 px, visible focus, contrast checks
- [ ] Animation performance and reduced-motion check

## Phase 11 - Verification and report
- [x] `sgb content` passes (every locked string present, prices unchanged)
- [x] `sgb guard` passes (no backend, env or Supabase files changed)
- [ ] Manual flow tests: nav anchors, menu select, estimator, reservation to Messenger, CRM join link, card flip
- [ ] Final report: modified files, untouched files, tested flows, "no backend changes" statement

## Phase 12 - Handoff
- [ ] Open PR for approval (no auto-deploy, no push without approval)

---

## Open questions
1. `docs/` holds four older roadmap files. Which is current? Default: treat this ROADMAP.md as the single source, unless you attach `docs/samgyupbob_website_redesign_roadmap_reconciled.md` for me to reconcile.
2. What do `scripts/regress-check.mjs` and `regress-inspect.mjs` do, and do they write to the live Supabase database? Not run until answered.
3. Is the QR refill page (`app/(refill)/r/[token]`) in scope for a visual refresh? Default: out of scope, untouched.
4. Does the promo wording on the site come from Supabase (`lib/promos.ts`) or is it hardcoded? Affects the content lock.
5. Do you have real photos yet? Phase 3 (hero) needs at least one hero photo and works best with 4 menu photos (`menu-199/299/379/499`). Options: (a) you drop real photos in `public/images/*` and set `src` in `lib/photos.ts`, (b) you pick temporary stock photos you are licensed to use, (c) keep the labeled placeholders and design around them. Default if no answer: (c).

## Changelog
| Date | Item | Notes |
|---|---|---|
| 2026-12-09 | Roadmap created | Live site inspected; concept conflicts documented |
| 2026-12-09 | Create branch `redesign/visual-only` (never main) | done |
| 2026-12-09 | Save content lock file from the live site | done; `sgb live` passed 63/63 |
| 2026-12-09 | Inventory of repo | done; repo map added, protected/wording file lists tightened |
| 2026-12-09 | List backend touchpoints | done |
| 2026-12-09 | Dev server verified | Next 15.5.29 compiles and serves / with 200 |
| 2026-12-09 | Script fixes | lint skipped when no script exists; build skipped while dev runs; `done` rejects ambiguous matches; added devwin, inventory, baseline, wip, undo |
| 2026-12-09 | Run `sgb baseline` | done; type check clean, build clean, 63/63 on live site |
| 2026-12-09 | Source files read | 31 files via `sgb pack`; design direction recorded |
| 2026-12-09 | Phase 1 written | phase1.zip: site.css + layout.tsx only (no wording, logic or backend files); CSS compiled with Tailwind 4.3.5 in a scratch project; not yet seen in a browser |
| 2026-12-09 | Color tokens from existing brand colors (brand palette kept; added ember / ember-deep / ember-raised dark tones) - in phase1.zip, awaiting your visual check | done |
| 2026-12-09 | Fonts: Anton (display + prices), Plus Jakarta Sans (body), Caveat Brush (script accent) via next/font; Outfit and Lilita One removed - in phase1.zip, awaiting your visual check (check the peso sign renders) | done |
| 2026-12-09 | Button and focus styles (sharp corners, 44px targets, dark-surface focus ring, uppercase labels via CSS only) - in phase1.zip, awaiting your visual check | done |
| 2026-12-09 | Phase 2 written | phase2.zip: Header, MobileNav, Footer, page.tsx, layout.tsx (body padding only). No wording, links, logic or backend files. Not yet seen in a browser |
| 2026-12-09 | Footer with original text - in phase2.zip, awaiting your visual check (full-width dark section, same two text lines; moved out of <main> in page.tsx; page bottom padding moved from layout.tsx into the footer) | done |
| 2026-12-09 | Design direction changed | Owner spec: concept palette (charcoal #12100E, cream #F5EFE6, orange #D9531E, seal red #9E1B1B), full-bleed hero. Brand brown/caramel/crimson retired |
| 2026-12-09 | "Eat All You Can!" hero, original copy, original CTAs ("See the 4 Menus", "Reserve via Messenger") | done |
| 2026-12-09 | Redesign price selector for 199 / 299 / 379 / 499 | done |
| 2026-12-09 | Per-menu card with original Restrictions / Upgrades lists | done |
| 2026-12-09 | "Reserve this menu" keeps existing behavior (preselects menu) | done |
| 2026-12-09 | Carousel / gallery for the 9 original dishes, numbered 01-09 | done |
| 2026-12-09 | Prev / next controls, swipe on mobile | done |
| 2026-12-09 | Restyle only; keep calculation logic untouched | done |
| 2026-12-09 | 12-Stamp Suki Card section, original disclaimer text | done |
| 2026-12-09 | Address, hours, Google Maps and Message Us links unchanged | done |
| 2026-12-09 | Restyle the reservation form; all fields, options and validation unchanged | done |
| 2026-12-09 | Message preview and "Continue to Messenger" behavior unchanged | done |
| 2026-12-09 | `sgb content` passes (every locked string present, prices unchanged) | done |
| 2026-12-09 | `sgb guard` passes (no backend, env or Supabase files changed) | done |
