# SAMGYUPBOB — COMPLETE WEBSITE REDESIGN ROADMAP

**Project:** SamgyupBob Marketing Website  
**Redesign:** Poster-Aligned Editorial Restaurant Experience  
**Intensity:** Major visual redesign  
**Implementation:** Claude Code  
**Architecture:** Next.js 15 App Router + Tailwind CSS v4 + existing Supabase refill application  
**Prototype Status:** Poster-aligned interactive HTML prototype verified (`index.html`)

---

# 1. PROJECT OBJECTIVE

Transform the current website from an AI-template-looking restaurant website into a distinctive, professionally art-directed restaurant website that faithfully translates the approved **SamgyupBob Unlimited** poster into a fast, responsive web experience.

The website must:

1. Make the restaurant's food and poster branding the primary visual attraction.
2. Establish a recognizable SamgyupBob brand identity anchored by the approved poster artwork.
3. Present the four unlimited menu packages (`UNLI 199`, `299`, `379`, `499`) with clear `RESTRICTIONS:` vs. `UPGRADES:` comparison.
4. Make reservations via Facebook Messenger honest, clear, and effortless to complete.
5. Reduce unnecessary SaaS-style cards, borders, pills, and decorative UI.
6. Improve mobile browsing with compact selector tabs and reduce unnecessary scrolling.
7. Preserve all existing working functionality.
8. Preserve the QR refill system (`/r/[token]`) and its URLs.
9. Maintain accessibility, SEO, performance, and responsive behavior.

**Non-negotiable:** This is primarily a design and user-experience project, not an excuse to rewrite the application's backend or working business logic.

---

# 2. DESIGN DIRECTION & POSTER ALIGNMENT

## 2.1 Selected Direction: Poster-Aligned Editorial Restaurant Design

Use the official **SamgyupBob Unlimited** poster and authentic food photography as the single source of visual truth.

The final website combines:

- Authentic tabletop grill & meat photography.
- Two-tone brand wordmark (`SAMGYUP` in deep charcoal brown + `BOB` in toasted caramel) with the round grill skillet emblem and red `삼겹살` stamp.
- Dry-bristle ink brush-stroke accents for prices (`UNLI 199`–`499`), meat labels, `UNLI SIDES` pills, and the `"Eat All You Can!"` banner.
- Restrained Korean geometric lattice corner ornaments.
- Clean hairline rules on warm parchment paper texture.
- Clear calls to action.

Avoid the appearance of a generic SaaS landing page.

## 2.2 Brand Identity & Exact Design Tokens

The approved poster is the source of truth for brand identity:

| Element | Direction / Token |
| :--- | :--- |
| Primary background (Parchment) | `#F5ECE0` (Light: `#FAF4EB`, Deep: `#EADBC8`) |
| Primary dark ink (Charcoal Brown) | `#2D150E` (Soft: `#4E2A1E`, Muted: `#7A5648`) |
| Primary brand accent (Caramel) | `#C18852` (Dark: `#9D6735`, Tint: `#E7D1B8`) |
| Secondary seal accent (Crimson Red) | `#A6131D` (Dark: `#820E16`, Tint: `#F3D8D6`) |
| Wordmark lockup | **SAMGYUP** (`#2D150E`) + **BOB** (`#C18852`) + `UNLIMITED` |
| Display headings | `Fraunces` (Black/ExtraBold) |
| Brush-script accents | `Caveat` (`"Eat All You Can!"`, `UNLI`, price numerals, `UNLI SIDES`) |
| Supporting body & labels | `Plus Jakarta Sans` + `Noto Sans KR` (`삼겹살`) |
| Decorative elements | Korean geometric lattice corner frames & dry-brush ink strokes |
| Photography | Real restaurant and food photography (round skillet / tabletop grill) |

**Logo Rule:** Do not redesign the logo. Use the supplied poster logo and grill skillet emblem exactly as approved.

## 2.3 Visual Rules

Avoid:

- Rounded SaaS cards everywhere.
- Excessive pill-shaped labels.
- Identical layouts repeated across sections.
- Excessive heavy borders or drop shadows.
- Generic gradients.
- Random decorative icons.
- Generic AI marketing copy.
- Stock photographs presented as real restaurant dishes without clear placement labels during staging.

Prefer:

- Large editorial headings paired with poster brush-stroke badges.
- Strong food image compositions.
- Natural spacing and subtle hairline dividers (`1px solid rgba(45, 21, 14, 0.16)`).
- Clear section transitions.
- Varied section layouts.
- Authentic restaurant photography.
- Strong contrast between prices/inclusions and supporting information.

---

# 3. PROTECT THE EXISTING APPLICATION

Before redesigning anything in Next.js, establish a reliable baseline.

## Phase 0 — Project Backup and Baseline

**Objective:** Protect the existing application and establish exactly what works.

### Tasks

- [ ] Confirm the current Git branch is `marketing-site`.
- [ ] Confirm the working tree is clean or document existing changes.
- [ ] Create a backup or checkpoint commit.
- [ ] Confirm the current production build passes (`npm run build`).
- [ ] Record the current Lighthouse results.
- [ ] Record the current website screenshots at mobile and desktop sizes.
- [ ] Record all existing routes.
- [ ] Inventory existing components and their responsibilities.
- [ ] Identify all client-side interactions.
- [ ] Identify all Supabase dependencies.
- [ ] Identify all environment variables.
- [ ] Confirm the refill application still works.

### Critical Protected Functionality

- QR refill routes: `/r/[token]`.
- Refill ordering.
- Table validation.
- Kitchen order submission.
- Refill status polling.
- Supabase integration.
- Existing API routes.
- Reservation message generation.
- Menu selection.
- Group bill calculation.
- Kids discount calculation (4ft and below at 50% off).
- Mobile navigation.
- Booking drawer or modal.

### Completion Criteria

- Existing application builds cleanly.
- No existing functionality is intentionally removed.
- Baseline is documented.
- A rollback point exists.

**Commit:** `chore: establish website redesign baseline`

---

# 4. VISUAL DESIGN DEVELOPMENT & BRAND ASSETS

## Phase 1 — Website Art Direction & Poster Tokens

**Objective:** Establish the poster-aligned design language in Tailwind CSS v4 / `site.css` before changing individual components.

### 1.1 Define the Visual Identity (Validated in HTML Prototype)

- [x] Finalize the parchment (`#F5ECE0`), charcoal brown (`#2D150E`), caramel (`#C18852`), and crimson red (`#A6131D`) palette.
- [x] Select the display font (`Fraunces`), body font (`Plus Jakarta Sans`), Korean font (`Noto Sans KR`), and brush-script font (`Caveat`).
- [x] Define two-tone wordmark styling (`SAMGYUP` + `BOB`) and red `삼겹살` stamp badge.
- [ ] Port CSS tokens, subtle paper-grain texture, hairline utilities, and brush-stroke utilities into `site.css` / Tailwind v4 `@theme`.
- [ ] Define button variants (`bg-crimson` primary reserve, `bg-brown` secondary action, `hairline-all` tertiary).
- [ ] Define image ratios and circular skillet framing options.
- [ ] Define desktop (`max-w-6xl`) and mobile content widths.
- [ ] Define visible focus states (`outline: 2px solid #A6131D`).

### Completion Criteria

Every major component has consistent poster-aligned CSS tokens before component refactoring starts.

**Commit:** `design: establish SamgyupBob poster visual identity`

---

## Phase 2 — Real Photography & Vector Brush Assets

**Objective:** Replace temporary placement visuals with authentic restaurant photography and clean vector dry-brush SVG masks.

This is one of the highest-impact phases.

### 2.1 Required Brand Vector Assets (`public/images/branding/`)

To achieve authentic dry-bristle ink edges (upgrading from geometric CSS `clip-path` polygons):

- [ ] `brush-banner-dark.svg` — Wide horizontal dry-brush stroke (`#2D150E`) for `"Eat All You Can!"`.
- [ ] `brush-price-dark.svg` — Blocky dry-brush ink patch (`#2D150E`) for `UNLI 199 / 299 / 379 / 499`.
- [ ] `brush-label-caramel.svg` — Tapered caramel brush stroke (`#C18852`) for meat titles (`PORK`, `PORK AND CHICKEN`, etc.).
- [ ] `brush-pill-dark.svg` — Compact dry-brush pill (`#2D150E`) for `UNLI SIDES`, `RESTRICTIONS:`, and `UPGRADES:`.
- [ ] `lattice-corner.svg` — Korean geometric corner frame ornament.
- [ ] Exact approved poster logo / round skillet emblem SVG or high-DPI transparent PNG.

### 2.2 Required Restaurant Photography (`public/images/`)

- [ ] `hero/`: Grilled meat being cooked on a tabletop grill surrounded by lettuce and banchan.
- [ ] `menus/`: Actual `UNLI 199` (Pork), `UNLI 299` (Pork and Chicken), `UNLI 379` (Pork, Chicken, and Beef), and `UNLI 499` (All Beef) platters/skillets.
- [ ] `sides/`: Real photographs of all nine approved side dishes (`01` Tofu through `09` Japchae).
- [ ] `restaurant/`: Restaurant interior, tabletop grill setup, and optional exterior at 364 National Highway 1, Brgy. Dila.

### 2.3 Photography Standards

Images must:

- Have consistent warm lighting matching the parchment/brown palette.
- Look natural rather than overly processed.
- Use realistic food colors.
- Be optimized via `next/image` with meaningful `alt` text.
- Remove all `"Placement Photo"` staging labels once real photos are added.

### Completion Criteria

- Main hero has an authentic restaurant visual.
- Dry-brush SVG assets render crisply at retina resolutions.
- Food imagery is consistent across all 4 menus and 9 sides.
- No broken images or oversized unoptimized assets.

**Commit:** `assets: add SamgyupBob photography and vector brush branding`

---

# 5. CORE WEBSITE REDESIGN

## Phase 3 — Header and Navigation

**Objective:** Create a distinctive, clean restaurant navigation experience aligned with the poster identity.

### Desktop

- [ ] Preserve the exact approved round grill skillet emblem and two-tone `SAMGYUPBOB UNLIMITED` wordmark.
- [ ] Keep navigation links clean (`4 Menus`, `Bill Estimator`, `9 Side Dishes`, `Promo & Card`, `Location`).
- [ ] Display verified operating hours (`Daily 4:00 PM – 12:00 AM`) subtly beside the prominent crimson `Reserve` CTA button.
- [ ] Ensure navigation remains readable with a translucent parchment backdrop (`bg-parchment/95 backdrop-blur-md`).

### Mobile

- [ ] Keep header compact (`h-16`) so the hero image and `"Eat All You Can!"` banner stay above the fold.
- [ ] Refine sticky bottom navigation (`4 Menus`, `Estimate`, `9 Sides`, `Reserve`).
- [ ] Respect iOS safe areas (`env(safe-area-inset-bottom)`).
- [ ] Ensure all buttons have accessible labels and comfortable tap targets.

**Files:** `Header.tsx`, `MobileNav.tsx`, `Logo.tsx`

**Commit:** `design: redesign SamgyupBob navigation`

---

## Phase 4 — Hero Section

**Objective:** Make the first screen immediately communicate the poster's identity and the restaurant's food appeal.

### Implementation Checklist

- [ ] Frame the section with subtle Korean geometric lattice corner ornaments (top-left and bottom-right).
- [ ] Display the red `삼겹살` stamp badge alongside `Brgy. Dila, City of Santa Rosa, Laguna`.
- [ ] Feature the bold `SAMGYUPBOB UNLIMITED` lockup paired with the dark-brown dry-brush banner: **`Eat All You Can!`**.
- [ ] Pair the left typography column with a prominent `4:5` (desktop) / `4:3` (mobile) tabletop Korean BBQ grill photograph.
- [ ] Include primary `See UNLI 199 – 499 Menus` and secondary `Reserve via Messenger` actions.
- [ ] Display the three grounded facts strip: `Starts At ₱199`, `4 Menus`, `9 Dishes`.

**Files:** `Hero.tsx`, `site.css`

**Commit:** `design: rebuild poster-aligned editorial hero`

---

## Phase 5 — Menu and Package Experience

**Objective:** Present the four poster packages with clear `RESTRICTIONS:` vs. `UPGRADES:` differentiation and effortless mobile switching.

### Approved Poster Menu Data

| Package | Price per Person | Tier Badge | Inclusions |
| :--- | :--- | :--- | :--- |
| **PORK** | **₱199** | `RESTRICTIONS:` | • UNLI Lettuce, and Rice<br>• UNLI Side Dishes<br>• Cheese 1-time serving |
| **PORK AND CHICKEN** | **₱299** | `RESTRICTIONS:` | • UNLI Lettuce, and Rice<br>• UNLI Side Dishes<br>• Cheese 1-time serving<br>• Enoki Mushroom 1-time serving |
| **PORK, CHICKEN, AND BEEF** | **₱379** | `UPGRADES:` | • UNLI Lettuce, and Rice<br>• UNLI Side Dishes<br>• **UNLI Cheese**<br>• **UNLI Enoki Mushroom** |
| **ALL BEEF** | **₱499** | `UPGRADES:` | • UNLI Lettuce, and Rice<br>• UNLI Side Dishes<br>• **UNLI Cheese**<br>• **UNLI Enoki Mushroom** |

### Desktop & Mobile Layout

- [ ] **Desktop (`lg:grid-cols-12`):** 3-column poster-inspired row ledger on the left (circular skillet photo | dark-brown + caramel dry-brush price badge | `UNLI SIDES` + `RESTRICTIONS:` / `UPGRADES:` list) paired with a sticky active package spotlight on the right.
- [ ] **Mobile & Tablet:** 4 compact selector tabs (`UNLI 199`, `299`, `379`, `499`) above a single focused package detail panel so customers never scroll through four repetitive cards.
- [ ] Keep selection state synchronized with the Group Bill Estimator and Messenger Reservation forms.

**Files:** `TierExplorer.tsx`, `lib/site-data.ts`, booking components

**Commit:** `design: redesign menu and package comparison`

---

## Phase 6 — Group Bill Estimator

**Objective:** Make the group calculator clean, accessible, and synchronized without visually dominating the page.

### Implementation Checklist

- [ ] Present as a horizontal editorial strip with a package dropdown and two clean `+` / `−` steppers (`Adults (Regular Rate)` and `Kids 4ft & Below (50% Off)`).
- [ ] Keep synchronized bidirectionally with the active menu selection in `TierExplorer`.
- [ ] Display itemized breakdown (e.g., `4 Adults × ₱199 = ₱796`) and prominent crimson estimated total.
- [ ] Pass selected menu, adult count, and kid count directly into the Messenger reservation modal when clicking `Reserve This Group →`.

### Verification Tests

- [ ] One adult.
- [ ] Multiple adults.
- [ ] One eligible child.
- [ ] Multiple eligible children (50% off calculation).
- [ ] Minimum 1 total guest guard (`adultCount === 0 && kidCount === 0` prevented).
- [ ] Every menu tier (`₱199`, `₱299`, `₱379`, `₱499`).

**File:** `BillEstimator.tsx`

**Commit:** `design: refine group bill estimator`

---

## Phase 7 — Nine Unlimited Side Dishes

**Objective:** Showcase all nine poster side dishes cleanly without invented descriptions or emojis.

### Approved Side Dishes (`01`–`09`)

1. `01` **Tofu**
2. `02` **Pipino**
3. `03` **Kimchi**
4. `04` **Fishcake**
5. `05` **Potato Marble**
6. `06` **Corn**
7. `07` **Sweet Banana**
8. `08` **Atchara**
9. `09` **Japchae**

### Implementation Checklist

- [ ] Header accented with the dark-brown dry-brush pill: `UNLI SIDES • Included in All 4 Menus`.
- [ ] **Mobile/Tablet:** Horizontal snap-scrolling strip with keyboard-accessible `←` / `→` scroll buttons.
- [ ] **Desktop:** Clean 3×3 grid with `4:3` dish photography and `01`–`09` index tags.
- [ ] Do not invent ingredient descriptions unless explicitly provided and approved by the owner.

**File:** `SideDishes.tsx`

**Commit:** `design: redesign side dish presentation`

---

## Phase 8 — Promotions and Rewards

**Objective:** Highlight the opening promo and present the physical loyalty card as a tactile, collectible 3D membership object rather than a flat digital widget.

### 8.1 First-50-Customer Promotion

- [ ] Dark charcoal-brown banner (`#2D150E`) with Korean lattice corner ornament and crimson `Opening Offer` tag.
- [ ] Headline: **`50% OFF for the First 50 Customers!`** in parchment and caramel.
- [ ] `Inquire via Messenger` button pre-fills the Messenger inquiry note.
- [ ] Preserve `PROMO_ACTIVE` flag in `lib/site-data.ts`; do not invent end dates or package restrictions.

### 8.2 Interactive 3D Physical Suki Card Preview (Enhanced Collectible Card Experience)

Instead of displaying a flat digital stamp card, render a realistic, interactive **3D physical membership card** crafted from thick, glossy laminated cardstock—while clearly labeling it as an in-store physical card preview (100 physical cards issued at the restaurant, 12 stamps, rewards at Stamp 6 and Stamp 12).

#### 1. Physical Appearance & Materiality
- [ ] **Cardstock Thickness:** Subtle visible layered card edges (`3D edge thickness` via layered box-shadows / pseudo-elements) so the card reads as thick coated cardstock with glossy lamination.
- [ ] **Surface Texture & Corners:** Very subtle paper/laminate micro-grain texture with slightly rounded collectible card corners.
- [ ] **Depth & Ambient Shadow:** Realistic perspective (`perspective: 1100px`) with soft ambient drop shadow beneath the card that shifts dynamically with tilt angle.
- [ ] **Angle-Responsive Reflective Glare & Lighting:** Dynamic CSS gradient specular reflection across the glossy laminate surface that tracks the card's `rotateX` / `rotateY` angle:
  - Tilt left → reflection shifts left.
  - Tilt right → reflection shifts right.
  - Tilt toward the viewer → brighter specular highlight.
  - Rotate away → subtly darker surface shading.
  - Flip → reveals the reverse artwork cleanly.

#### 2. Full 3D Rotation & Natural Discovery Controls
Keep the default resting angle elegant and let visitors inspect the card naturally across desktop and mobile without installing external animation libraries:

| Interaction | Behavior |
| :--- | :--- |
| **Mouse movement (hover)** | Card subtly tilts toward the cursor with live specular glare shift |
| **Drag horizontally (mouse / pointer)** | Smoothly rotates left and right (`rotateY`) |
| **Drag vertically (mouse / pointer)** | Smoothly tilts up and down (`rotateX`) within a comfortable viewing range |
| **Mobile touch drag** | Smooth single-finger pointer drag to inspect angles without hijacking vertical page scroll |
| **Double-click / double-tap** | Flips smoothly (`180°`) to the opposite side |
| **Flip button control** | Accessible button (`Flip Card ↻`) to toggle Front / Back view |
| **Reset button control** | Accessible button (`Reset View`) to smoothly return the card to its resting angle |

#### 3. Front and Back Artwork Composition
- [ ] **Front Side (`backface-visibility: hidden`):**
  - Official **SamgyupBob Unlimited** branding (`SAMGYUP` + `BOB` wordmark, round grill skillet emblem, and red `삼겹살` stamp).
  - Loyalty program title (`12-Stamp Suki Card` • `In-Store Physical Card Preview`).
  - 12 stamp positions (`1`–`12`) highlighting **Stamp 6** and **Stamp 12** reward milestones (non-clickable so users never mistake the preview for an active online stamp tracker).
  - Restrained Korean lattice corner graphic composition.
- [ ] **Back Side (`rotateY(180deg)`, `backface-visibility: hidden`):**
  - Owner-approved reward information summary.
  - **Stamp 6 Reward** details (owner-approved).
  - **Stamp 12 Reward** details (owner-approved).
  - In-store physical card terms & conditions (100 physical cards issued at the restaurant; stamped by staff upon dine-in checkout; real digital loyalty tracking remains a separate future project).

#### 4. Next.js + Tailwind Technical Implementation
- [ ] Pure CSS 3D transforms (`transform-style: preserve-3d`, `perspective`, `rotateX`, `rotateY`, `backface-visibility: hidden`).
- [ ] React Pointer Events (`onPointerDown`, `onPointerMove`, `onPointerUp`) for unified mouse and mobile touch rotation.
- [ ] CSS radial/linear gradient glare layer driven by lightweight CSS custom properties (`--glare-x`, `--glare-y`, `--glare-opacity`) updated smoothly via `requestAnimationFrame`.
- [ ] Full `prefers-reduced-motion` support: disables continuous tilt/motion animations while keeping instant, accessible Front/Back flip toggle working cleanly.

**Files:** `Loyalty.tsx`, `StampCard.tsx`, `lib/site-data.ts`

**Commit:** `design: implement interactive 3D physical loyalty card and promo banner`

---

## Phase 9 — Location and Honest Messenger Reservation

**Objective:** Convert interested visitors into actual reservation inquiries without faking instant bookings.

### 9.1 Location

- [ ] Display restaurant dining photo preview alongside verified address: **`364 National Highway 1, Brgy. Dila, City of Santa Rosa, Laguna`**.
- [ ] Display verified hours: **`4:00 PM – 12:00 AM Daily`**.
- [ ] Provide direct `Google Maps ↗` and `Message Us ↗` links.

### 9.2 Honest Messenger Inquiry Flow

- [ ] Keep both the inline location form and the quick-access modal/drawer synchronized.
- [ ] Render a **Live Messenger Message Preview** box that updates in real time as the guest types their name, date, time (`4:00 PM`–`11:00 PM`), preferred menu (`UNLI 199`–`499`), adults, kids (≤4ft), and optional notes.
- [ ] Clicking **`Copy & Open Messenger`** copies the formatted inquiry to the clipboard, opens `https://m.me/samgyupbob`, and displays honest two-step instructions (paste & send in Messenger, wait for staff reply to confirm).
- [ ] Never generate fake reservation reference numbers or claim a table is confirmed before staff replies.

**Files:** `Location.tsx`, `ReservationForm.tsx`, `BookingDialogs.tsx`, `reservation.ts`, `lib/contact.ts`

**Commit:** `design: improve location and reservation conversion`

---

# 6. RESPONSIVE DESIGN & QUALITY ASSURANCE

## Phase 10 — Responsive Verification

Test across all target viewports to verify zero horizontal overflow, legible typography, and clean spacing:

- **Mobile:** `360px`, `390px`, `430px` (verify sticky bottom nav safe-area clearance, compact menu tabs, and 3D loyalty card touch drag/flip).
- **Tablet:** `768px`, `820px`, `1024px` (verify intermediate grid wrapping and estimator controls).
- **Desktop:** `1280px`, `1440px`, `1920px` (verify 3-column poster menu ledger and sticky spotlight).

**Commit:** `design: complete responsive website redesign`

---

## Phase 11 — Accessibility, SEO, and Performance

- [ ] Correct heading hierarchy (`h1` through `h3`) and sufficient contrast across `#F5ECE0` and `#2D150E`.
- [ ] Descriptive `alt` text on all food and restaurant photos; `aria-hidden="true"` on decorative lattice SVGs and specular glare layers.
- [ ] Keyboard-accessible tabs, steppers, side-dish carousel controls, 3D loyalty card Flip/Reset buttons, and modal (`Escape` key dismissal + focus management).
- [ ] `prefers-reduced-motion` support across the 3D loyalty card and smooth scroll interactions.
- [ ] LocalBusiness JSON-LD schema updated with verified Santa Rosa address, `4:00 PM – 12:00 AM` hours, and `₱199–₱499` price range.
- [ ] Homepage indexable; `/r/[token]` refill routes remain `noindex`.
- [ ] Target Lighthouse scores: **Performance 95+**, **Accessibility 100**, **Best Practices 100**, **SEO 100**.

**Commit:** `quality: optimize accessibility seo and performance`

---

## Phase 12 — Full Regression Testing

- [ ] Verify all marketing interactions (4-menu tabs/rows, bill estimator math, 9 side dishes scroll, promo inquiry pre-fill, 3D loyalty card tilt/drag/flip/reset, Messenger copy & open).
- [ ] Verify QR refill application (`/r/[token]`, active/closed table states, refill order submission, duplicate guard, kitchen order creation, status polling, Supabase calls).
- [ ] Pass TypeScript check, lint check, and `npm run build`.

**Commit:** `test: verify marketing and refill application`

---

## Phase 13 — Owner Verification & Deployment

- [ ] Final owner sign-off on all four menu prices (`₱199`, `₱299`, `₱379`, `₱499`), `RESTRICTIONS:` vs. `UPGRADES:` wording, 9 side dish names, kids 4ft 50% discount, First 50 Customers promo, 12-stamp physical card front/back reward details, `4:00 PM – 12:00 AM` hours, and real restaurant photographs.
- [ ] End-to-end Messenger and 3D card touch test on iOS and Android phones.
- [ ] Deploy to production and verify live homepage + existing QR refill links.

**Final Commit:** `release: launch SamgyupBob redesigned website`

---

# 7. IMPLEMENTATION RULES FOR CLAUDE CODE

1. **Work phase by phase:** Complete one phase, verify visually and functionally, and commit before moving to the next.
2. **Inspect before editing:** Read each existing file (`Hero.tsx`, `TierExplorer.tsx`, `BillEstimator.tsx`, `SideDishes.tsx`, `Loyalty.tsx`, `StampCard.tsx`, `Location.tsx`, `lib/site-data.ts`) before modifying it.
3. **Separate visual changes from business logic:** Keep Supabase queries, API contracts, QR refill routes (`/r/[token]`), and pricing logic intact.
4. **No fake content:** Never invent customer reviews, fake booking confirmations, or unapproved food descriptions.
5. **No unnecessary animation dependencies:** Build the 3D loyalty card using native CSS 3D transforms and React pointer events.
6. **Protect the QR refill application:** Keep marketing and refill layouts strictly isolated.