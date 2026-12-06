# SAMGYUPBOB --- COMPLETE WEBSITE REDESIGN ROADMAP

**Project:** SamgyupBob Marketing Website\
**Redesign:** Premium Editorial Restaurant Experience\
**Intensity:** Major visual redesign\
**Implementation:** Claude Code\
**Architecture:** Next.js 15 App Router + Tailwind CSS v4 + existing
Supabase refill application

------------------------------------------------------------------------

# 1. PROJECT OBJECTIVE

Transform the current website from an AI-template-looking restaurant
website into a distinctive, professionally art-directed restaurant
website.

The website should feel like it was designed by an experienced web
design agency, with deliberate typography, photography, composition,
spacing, and visual hierarchy.

The redesign must:

1.  Make the restaurant's food the primary visual attraction.
2.  Establish a recognizable SamgyupBob brand identity.
3.  Improve the menu presentation and package comparison.
4.  Make reservations easier to understand and complete.
5.  Reduce unnecessary cards, borders, pills, and decorative UI.
6.  Improve mobile browsing and reduce unnecessary scrolling.
7.  Preserve all existing working functionality.
8.  Preserve the QR refill system and its URLs.
9.  Maintain accessibility, SEO, performance, and responsive behavior.

**Non-negotiable:** This is primarily a design and user-experience
project, not an excuse to rewrite the application's backend or working
business logic.

# 2. DESIGN DIRECTION

## 2.1 Selected direction: Premium editorial restaurant design

Use premium restaurant websites and editorial food photography as visual
inspiration.

The final website should combine:

-   Strong restaurant identity.
-   Authentic food photography.
-   Distinctive typography.
-   Editorial layouts.
-   Deliberate asymmetry.
-   Restrained decorative elements.
-   Strong price presentation.
-   Clear calls to action.

Avoid the appearance of a generic SaaS landing page.

## 2.2 Brand identity

The poster is the source of truth for brand identity.

  Element                 Direction
  ----------------------- --------------------------------------
  Primary background      Parchment cream
  Primary dark color      Deep brown
  Accent                  Caramel
  Secondary accent        Small red details
  Display typography      Bold, distinctive, chunky
  Supporting typography   Clean and readable
  Decorative elements     Restrained poster-inspired artwork
  Photography             Real restaurant and food photography

Reference colors:

-   Deep brown: `#341410`
-   Caramel: `#B3602B`
-   Red accent: `#A6131D`

Do not redesign the logo. Use the supplied poster logo exactly as
approved, including the artwork inside the logo.

## 2.3 Visual rules

Avoid:

-   Rounded cards everywhere.
-   Excessive pill-shaped labels.
-   Identical layouts repeated across sections.
-   Excessive borders.
-   Generic gradients.
-   Random decorative icons.
-   Unnecessary shadows.
-   Tiny uppercase labels everywhere.
-   Generic AI marketing copy.
-   Stock photographs that do not represent the restaurant.

Prefer:

-   Large editorial headings.
-   Strong image compositions.
-   Natural spacing.
-   Intentional alignment.
-   Clear section transitions.
-   Varied section layouts.
-   Authentic restaurant photography.
-   Strong contrast between important and supporting information.

# 3. PROTECT THE EXISTING APPLICATION

Before redesigning anything, establish a reliable baseline.

## Phase 0 --- Project backup and baseline

**Objective:** Protect the existing application and establish exactly
what works.

### Tasks

-   [ ] Confirm the current Git branch is `marketing-site`.
-   [ ] Confirm the working tree is clean or document existing changes.
-   [ ] Create a backup or checkpoint commit.
-   [ ] Confirm the current production build passes.
-   [ ] Record the current Lighthouse results.
-   [ ] Record the current website screenshots at mobile and desktop
    sizes.
-   [ ] Record all existing routes.
-   [ ] Inventory existing components and their responsibilities.
-   [ ] Identify all client-side interactions.
-   [ ] Identify all Supabase dependencies.
-   [ ] Identify all environment variables.
-   [ ] Confirm the refill application still works.

### Critical protected functionality

-   QR refill routes: `/r/[token]`.
-   Refill ordering.
-   Table validation.
-   Kitchen order submission.
-   Refill status polling.
-   Supabase integration.
-   Existing API routes.
-   Reservation message generation.
-   Menu selection.
-   Group bill calculation.
-   Kids discount calculation.
-   Mobile navigation.
-   Booking drawer or modal.

### Completion criteria

-   Existing application builds.
-   No existing functionality is intentionally removed.
-   Baseline is documented.
-   A rollback point exists.

**Commit:** `chore: establish website redesign baseline`

------------------------------------------------------------------------

# 4. VISUAL DESIGN DEVELOPMENT

## Phase 1 --- Website art direction

**Objective:** Establish the design language before changing individual
components.

### 1.1 Define the visual identity

-   [ ] Finalize the cream, brown, caramel and red palette.
-   [ ] Select the display font.
-   [ ] Select the supporting body font.
-   [ ] Select a suitable brush-script font for the tagline, if it
    improves readability.
-   [ ] Define heading hierarchy.
-   [ ] Define button styles.
-   [ ] Define image treatments.
-   [ ] Define section spacing.
-   [ ] Define desktop and mobile content widths.
-   [ ] Define border and radius usage.
-   [ ] Define a consistent icon style.

### 1.2 Create a design reference board

Collect references for:

-   Restaurant hero sections.
-   Food photography.
-   Editorial typography.
-   Restaurant menu layouts.
-   Promotional banners.
-   Mobile navigation.
-   Reservation experiences.

The references should guide composition and visual quality, not be
copied blindly.

### 1.3 Create a design specification

Document:

-   Color tokens.
-   Typography tokens.
-   Spacing scale.
-   Button variants.
-   Image ratios.
-   Section layouts.
-   Responsive breakpoints.
-   Interaction states.

### Completion criteria

Every major component has a consistent visual direction before
implementation starts.

**Commit:** `design: establish SamgyupBob visual identity`

------------------------------------------------------------------------

## Phase 2 --- Real photography and visual assets

**Objective:** Replace placeholder-style visuals with authentic
restaurant imagery.

This is one of the highest-impact phases.

### 2.1 Required photography

-   [ ] Hero: grilled meat being cooked on a grill.
-   [ ] Pork package: actual pork selection.
-   [ ] Pork and chicken package: actual food selection.
-   [ ] Pork, chicken and beef package: actual food selection.
-   [ ] All-beef package: actual beef selection.
-   [ ] Side dishes: real photographs of the nine listed dishes.
-   [ ] Restaurant interior.
-   [ ] Grill/table experience.
-   [ ] Optional restaurant exterior.

### 2.2 Photography standards

Images should:

-   Have consistent lighting.
-   Look natural rather than overly processed.
-   Use realistic food colors.
-   Have appropriate cropping.
-   Be optimized for mobile.
-   Have meaningful alt text.
-   Avoid watermarks.
-   Represent the actual restaurant wherever possible.

### 2.3 Asset organization

Suggested structure:

``` text
public/
  images/
    hero/
    menus/
    sides/
    restaurant/
    promotions/
    branding/
```

Use Next.js Image for optimization.

Do not use generated images as though they were actual restaurant
photographs. If authentic photography is unavailable, use clearly
approved brand illustrations or temporary placeholders rather than
misleading customers.

### Completion criteria

-   Main hero has an authentic visual.
-   Food imagery is consistent.
-   No broken images.
-   No oversized unoptimized assets.
-   Images look good on mobile and desktop.

**Commit:** `assets: add SamgyupBob photography and branding`

------------------------------------------------------------------------

# 5. CORE WEBSITE REDESIGN

## Phase 3 --- Header and navigation

**Objective:** Create a distinctive, clean restaurant navigation
experience.

### Desktop

-   [ ] Preserve the exact approved logo.
-   [ ] Reduce unnecessary header decoration.
-   [ ] Improve logo sizing.
-   [ ] Refine navigation typography.
-   [ ] Make the reservation action prominent.
-   [ ] Improve spacing between navigation items.
-   [ ] Ensure navigation remains readable.

### Mobile

-   [ ] Improve the header proportions.
-   [ ] Keep the logo recognizable.
-   [ ] Avoid unnecessary header height.
-   [ ] Refine the sticky bottom navigation.
-   [ ] Ensure navigation does not obscure content.
-   [ ] Respect iOS safe areas.
-   [ ] Ensure all buttons have accessible labels.

### Design rule

Navigation should support the restaurant experience, not become the main
visual attraction.

**Files:** `Header.tsx`, `MobileNav.tsx`, `Logo.tsx`

**Commit:** `design: redesign SamgyupBob navigation`

------------------------------------------------------------------------

## Phase 4 --- Hero section

**Objective:** Make the first screen immediately communicate the
restaurant's appeal.

### Current problem

The current hero depends heavily on text, a dark background and
decorative grill-like artwork. It does not make customers hungry.

### New direction

-   [ ] Introduce a large food photograph.
-   [ ] Establish a strong visual composition.
-   [ ] Use a distinctive display heading.
-   [ ] Keep the tagline: "Eat All You Can!"
-   [ ] Make the location easy to identify.
-   [ ] Present the starting price clearly.
-   [ ] Include the existing menu and reservation actions.
-   [ ] Retain the four-menu selling point.
-   [ ] Use restrained poster-inspired decoration.
-   [ ] Ensure text remains readable over imagery.

### Hero content

Main headline:

**EAT ALL YOU CAN!**

Supporting copy should communicate:

-   Grilled pork, chicken and beef.
-   Santa Rosa, Laguna.
-   Available menu packages.
-   A clear reason to visit.

Existing hero statistics should remain grounded in approved information:

-   Starts ₱199.
-   Four menus.
-   Side dish count must be reconciled with the nine dishes listed on
    the poster before publication.

### Desktop

Use a strong image-led composition, with text and imagery working
together rather than a generic centered text block.

### Mobile

-   [ ] Make the image prominent.
-   [ ] Keep the headline readable.
-   [ ] Place the reservation action within easy reach.
-   [ ] Avoid excessive hero height.
-   [ ] Avoid hiding essential information below the fold.

### Completion criteria

A customer should understand what the restaurant offers and how to
reserve within a few seconds.

**Files:** `Hero.tsx`, `site.css`

**Commit:** `design: rebuild editorial restaurant hero`

------------------------------------------------------------------------

## Phase 5 --- Menu and package experience

**Objective:** Make the four packages easy to understand, compare and
select.

The menu is the primary commercial content of the website.

### Approved menu data

  Package                    Price per person
  ------------------------ ------------------
  Pork                                   ₱199
  Pork and Chicken                       ₱299
  Pork, Chicken and Beef                 ₱379
  All Beef                               ₱499

### Inclusions

All packages:

-   Refill lettuce.
-   Refill rice.
-   Refill side dishes.

₱199:

-   Cheese: one serving.

₱299:

-   Cheese: one serving.
-   Enoki mushroom: one serving.

₱379 and ₱499:

-   Refillable cheese.
-   Refillable enoki mushroom.

### Design improvements

-   [ ] Replace repetitive card layouts.
-   [ ] Create a more editorial menu presentation.
-   [ ] Improve price visibility.
-   [ ] Make package differences obvious.
-   [ ] Improve inclusion readability.
-   [ ] Use authentic food photography.
-   [ ] Make selected packages visually distinct.
-   [ ] Retain reservation actions.
-   [ ] Improve package selection on mobile.
-   [ ] Avoid requiring excessive scrolling.

### Desktop direction

Consider a comparison layout with distinct package presentations instead
of four identical oversized cards.

### Mobile direction

Use compact package selectors and a focused package-detail area.

Do not force customers to scroll through four nearly identical cards.

### Functional requirements

-   [ ] Keep all four package options.
-   [ ] Keep selection state.
-   [ ] Keep reservation tier synchronization.
-   [ ] Keep the correct price in reservation messages.
-   [ ] Keep menu selection synchronized with the group estimator.
-   [ ] Verify all package inclusions against the source data.

**Files:** `TierExplorer.tsx`, `lib/site-data.ts`, booking components.

**Commit:** `design: redesign menu and package comparison`

------------------------------------------------------------------------

## Phase 6 --- Group bill estimator

**Objective:** Make the calculator useful without making it visually
dominate the website.

### Current problems

-   The estimator looks like another independent dashboard card.
-   Too many controls compete for attention.
-   Its layout is visually dense.

### Improvements

-   [ ] Simplify the visual structure.
-   [ ] Improve price hierarchy.
-   [ ] Make adult and child controls clearer.
-   [ ] Reduce decorative borders.
-   [ ] Improve number stepper buttons.
-   [ ] Make the estimated total prominent.
-   [ ] Make the reservation action obvious.
-   [ ] Improve mobile layout.
-   [ ] Keep the calculator accessible.

### Preserve calculation rules

-   All four menu prices.
-   Adult count.
-   Kids count.
-   Kids 4ft and below at 50% off, pending final owner confirmation.
-   Correct total calculation.
-   Shared menu selection.

### Tests

-   [ ] One adult.
-   [ ] Multiple adults.
-   [ ] One eligible child.
-   [ ] Multiple eligible children.
-   [ ] Zero adults.
-   [ ] Zero children.
-   [ ] Every menu tier.
-   [ ] Price synchronization with reservation.

**File:** `BillEstimator.tsx`

**Commit:** `design: refine group bill estimator`

------------------------------------------------------------------------

## Phase 7 --- Side dishes

**Objective:** Make the food feel authentic and appealing.

### Approved dishes

1.  Tofu
2.  Pipino
3.  Kimchi
4.  Fishcake
5.  Potato Marble
6.  Corn
7.  Sweet Banana
8.  Atchara
9.  Japchae

### Improvements

-   [ ] Replace emoji-style imagery with real dish photographs.
-   [ ] Improve image consistency.
-   [ ] Remove unnecessary individual card decorations.
-   [ ] Improve dish names and typography.
-   [ ] Add owner-approved descriptions.
-   [ ] Improve desktop layout.
-   [ ] Improve mobile swipe behavior.
-   [ ] Ensure the carousel works with keyboard navigation.
-   [ ] Avoid clipping the last item.

### Content restrictions

Do not invent ingredients, descriptions or preparation methods.

The owner must approve the descriptions, particularly for Potato Marble
and Sweet Banana.

**File:** `SideDishes.tsx`

**Commit:** `design: redesign side dish presentation`

------------------------------------------------------------------------

## Phase 8 --- Promotions and rewards

**Objective:** Make promotions attractive and rewards understandable.

### 8.1 First-50-customer promotion

Current promotion:

**50% OFF for the First 50 Customers!**

Improvements:

-   [ ] Create a strong promotional visual.
-   [ ] Make the discount immediately visible.
-   [ ] Improve the call to action.
-   [ ] Use a dedicated visual composition.
-   [ ] Avoid making it look like an ordinary card.
-   [ ] Ensure the offer's scope is confirmed by the owner.

Do not invent:

-   Promotion end dates.
-   Eligible package restrictions.
-   Dine-in restrictions.
-   Automatic customer counting.

Keep the existing `PROMO_ACTIVE` configuration.

### 8.2 Stamp card

Current rewards preview:

-   100 physical cards.
-   12 stamps.
-   Rewards at stamp 6 and stamp 12.

Improvements:

-   [ ] Make the preview smaller.
-   [ ] Give it a physical loyalty-card appearance.
-   [ ] Clearly label it as a preview.
-   [ ] Remove misleading interactive behavior.
-   [ ] Avoid implying that online stamps are real.
-   [ ] Use owner-approved reward information.

Real loyalty functionality remains a separate project.

**Files:** `Loyalty.tsx`, `StampCard.tsx`, `lib/site-data.ts`

**Commit:** `design: redesign promotion and rewards presentation`

------------------------------------------------------------------------

## Phase 9 --- Location and reservation experience

**Objective:** Convert interested visitors into actual reservation
inquiries.

### 9.1 Location

Improve:

-   [ ] Address presentation.
-   [ ] Opening hours.
-   [ ] Google Maps directions.
-   [ ] Message Us action.
-   [ ] Restaurant photographs, if available.
-   [ ] Mobile location layout.

Approved hours currently recorded:

**4:00 PM--12:00 AM daily.**

The owner should reconfirm these before publication.

Do not publish an unverified last-call time.

### 9.2 Reservation experience

The reservation system currently uses Messenger as the contact channel.

It does not create a confirmed booking in Supabase.

The current behavior must remain honest:

-   Customer fills out the reservation form.
-   The website prepares the reservation message.
-   Messenger copies the message and opens the Page chat.
-   The customer sends the message.
-   Staff confirms the booking.

### Improvements

-   [ ] Simplify reservation form layout.
-   [ ] Improve input labels.
-   [ ] Improve date and time selection.
-   [ ] Make required fields obvious.
-   [ ] Improve package selection.
-   [ ] Improve guest count selection.
-   [ ] Improve validation messages.
-   [ ] Improve confirmation instructions.
-   [ ] Make Messenger action visually prominent.
-   [ ] Test on a real phone.

### Critical rules

-   Do not claim a booking is confirmed when it is not.
-   Do not invent available booking slots.
-   Do not create fake reservation reference numbers.
-   Do not change the Messenger destination without approval.
-   Keep SMS disabled unless explicitly enabled.

**Files:** `Location.tsx`, `ReservationForm.tsx`, `BookingDialogs.tsx`,
`reservation.ts`, `lib/contact.ts`

**Commit:** `design: improve location and reservation conversion`

------------------------------------------------------------------------

# 6. RESPONSIVE DESIGN

## Phase 10 --- Desktop and mobile redesign

**Objective:** Design intentionally for both screen sizes rather than
simply shrinking the desktop layout.

### Desktop targets

Test at:

-   1280px
-   1440px
-   1920px

Check:

-   [ ] Hero composition.
-   [ ] Header spacing.
-   [ ] Menu comparison.
-   [ ] Calculator layout.
-   [ ] Side dish presentation.
-   [ ] Promotion.
-   [ ] Location and booking.
-   [ ] Maximum content width.
-   [ ] Section transitions.

### Mobile targets

Test at:

-   360px
-   390px
-   430px

Check:

-   [ ] Header height.
-   [ ] Hero image crop.
-   [ ] Heading wrapping.
-   [ ] Menu selection.
-   [ ] Calculator controls.
-   [ ] Side dish carousel.
-   [ ] Promotional banner.
-   [ ] Stamp card.
-   [ ] Reservation form.
-   [ ] Sticky navigation.
-   [ ] Safe-area spacing.

### Tablet targets

Test at:

-   768px
-   820px
-   1024px

The current screenshot at 768px shows that some components feel cramped
at intermediate widths.

Specifically inspect:

-   Menu tabs.
-   Package cards.
-   Estimator controls.
-   Side dish carousel.
-   Location and reservation columns.

### Responsive design rules

-   No horizontal overflow.
-   No clipped text.
-   No overlapping controls.
-   No excessively narrow cards.
-   No unnecessarily tall sections.
-   No buttons that are difficult to tap.
-   No mobile elements obscuring content.

**Commit:** `design: complete responsive website redesign`

------------------------------------------------------------------------

# 7. FINAL QUALITY AND RELEASE

## Phase 11 --- Accessibility, SEO and performance

**Objective:** Preserve the existing technical quality after the visual
redesign.

### Accessibility

-   [ ] Correct heading hierarchy.
-   [ ] Sufficient color contrast.
-   [ ] Descriptive image alt text.
-   [ ] Keyboard-accessible navigation.
-   [ ] Visible focus states.
-   [ ] Accessible forms.
-   [ ] Accessible dialogs.
-   [ ] Screen-reader-friendly buttons.
-   [ ] Reduced-motion support.
-   [ ] No inaccessible carousel controls.

### SEO

-   [ ] Correct page title.
-   [ ] Correct meta description.
-   [ ] Correct canonical URL.
-   [ ] Open Graph image updated.
-   [ ] Favicon updated.
-   [ ] LocalBusiness JSON-LD verified.
-   [ ] Address verified.
-   [ ] Hours verified.
-   [ ] Price range verified.
-   [ ] No prohibited branding text.
-   [ ] Homepage remains indexable.
-   [ ] Refill routes remain noindex.

### Performance

-   [ ] Optimize all photographs.
-   [ ] Use appropriate image sizes.
-   [ ] Avoid unnecessary JavaScript.
-   [ ] Avoid layout shifts.
-   [ ] Lazy-load below-the-fold images.
-   [ ] Prioritize the hero image.
-   [ ] Avoid unnecessary font weights.
-   [ ] Check network requests.
-   [ ] Run production build.

### Target Lighthouse scores

  Category           Target
  ---------------- --------
  Performance           95+
  Accessibility         100
  Best Practices        100
  SEO                   100

These are targets, not a reason to compromise the visual experience.

**Commit:** `quality: optimize accessibility seo and performance`

------------------------------------------------------------------------

## Phase 12 --- Full regression testing

**Objective:** Prove the redesigned website still works.

### Marketing website

-   [ ] Navigation links.
-   [ ] Menu selection.
-   [ ] Reservation buttons.
-   [ ] Group estimator.
-   [ ] Adult stepper.
-   [ ] Child stepper.
-   [ ] Kids discount.
-   [ ] Side dish carousel.
-   [ ] Promotion configuration.
-   [ ] Stamp preview.
-   [ ] Google Maps.
-   [ ] Messenger link.
-   [ ] Reservation message generation.
-   [ ] Date validation.
-   [ ] Mobile booking drawer.
-   [ ] Modal ESC behavior.
-   [ ] Focus trap.
-   [ ] iOS safe-area handling.

### Refill application

The marketing redesign must not break the existing refill application.

Test:

-   [ ] Invalid QR token.
-   [ ] Valid QR token.
-   [ ] Closed table.
-   [ ] Active table.
-   [ ] Menu loading.
-   [ ] Real refill order submission.
-   [ ] Duplicate submission protection.
-   [ ] Kitchen order creation.
-   [ ] Order status polling.
-   [ ] Supabase communication.

### Build checks

Run:

-   TypeScript checks.
-   ESLint or existing lint command.
-   Production build.
-   Existing automated tests.
-   Manual regression tests.

**Commit:** `test: verify marketing and refill application`

------------------------------------------------------------------------

## Phase 13 --- Owner verification and deployment

**Objective:** Release only after the design and business information
have been approved.

### Owner confirmation

-   [ ] Four menu prices.
-   [ ] All package inclusions.
-   [ ] Side dish descriptions.
-   [ ] Kids discount.
-   [ ] Promotion scope.
-   [ ] Promotion end condition.
-   [ ] Stamp rewards.
-   [ ] Stamp earning rules.
-   [ ] Opening hours.
-   [ ] Restaurant address.
-   [ ] Reservation time slots.
-   [ ] Messenger Page availability.
-   [ ] Poster artwork permission.
-   [ ] Real restaurant photographs.

### Deployment

-   [ ] Test Messenger on an actual phone.
-   [ ] Test reservation flow on an actual phone.
-   [ ] Complete refill regression.
-   [ ] Check production environment variables.
-   [ ] Set `SITE_URL` to the approved marketing domain.
-   [ ] Verify canonical URLs.
-   [ ] Verify OG previews.
-   [ ] Merge `marketing-site` into the deployment branch.
-   [ ] Deploy.
-   [ ] Verify production homepage.
-   [ ] Verify QR refill URLs.
-   [ ] Verify production API communication.
-   [ ] Check error logs.
-   [ ] Monitor the website after release.

Do not reprint QR codes unless the domain or QR destination changes.

**Final commit:** `release: launch SamgyupBob redesigned website`

------------------------------------------------------------------------

# 8. IMPLEMENTATION RULES FOR CLAUDE CODE

These rules apply to every phase.

## Rule 1 --- Work phase by phase

Do not attempt to redesign the entire website in one enormous operation.

Complete one phase, verify it, and commit before proceeding.

## Rule 2 --- Inspect before editing

Before changing a component:

-   Read the existing file.
-   Understand its current behavior.
-   Identify its dependencies.
-   Identify state and props.
-   Identify related CSS.
-   Identify existing tests.

Never assume how a component works based on its filename.

## Rule 3 --- Separate visual changes from business logic

Prefer modifying:

-   JSX structure.
-   Tailwind classes.
-   CSS tokens.
-   Typography.
-   Spacing.
-   Image presentation.
-   Responsive behavior.

Avoid changing:

-   Supabase queries.
-   API contracts.
-   Refill ordering.
-   Database schemas.
-   QR token behavior.
-   Reservation message semantics.
-   Pricing calculations.

Only modify behavior when explicitly required and approved.

## Rule 4 --- No fake content

Do not invent:

-   Customer reviews.
-   Restaurant awards.
-   Food ingredients.
-   Discounts.
-   Booking availability.
-   Opening hours.
-   Customer counts.
-   Loyalty rewards.
-   Restaurant facilities.

Use owner-approved information.

## Rule 5 --- No unnecessary dependencies

Do not install another UI framework or animation library just to make
the website look better.

Use the existing Next.js and Tailwind stack wherever possible.

## Rule 6 --- No generic AI design

Before completing a component, ask:

"Would this design look like a generic AI-generated restaurant
template?"

If yes, reconsider its composition.

Avoid using the same card layout for every section.

## Rule 7 --- Test every change

Each phase must have:

1.  Implementation.
2.  Visual inspection.
3.  Functional verification.
4.  Responsive verification where applicable.
5.  Build or relevant test.
6.  Git commit.
7.  Updated roadmap checklist.

## Rule 8 --- Protect the QR refill application

Do not move or rename refill routes again.

Keep the marketing and refill layouts isolated.

The QR refill application is an existing product, not part of the visual
redesign.

------------------------------------------------------------------------

# 9. DEFINITION OF DONE

The redesign is complete only when all these conditions are satisfied.

### Visual quality

-   [ ] The website has a recognizable identity.
-   [ ] The hero uses authentic restaurant imagery.
-   [ ] The menu is easy to compare.
-   [ ] Typography feels intentional.
-   [ ] Cards are no longer excessively repetitive.
-   [ ] Sections have different visual compositions.
-   [ ] Promotions attract attention appropriately.
-   [ ] The website feels like a restaurant brand, not a dashboard.

### User experience

-   [ ] Customers understand the packages.
-   [ ] Customers can calculate group costs.
-   [ ] Customers can navigate easily.
-   [ ] Customers can prepare a reservation inquiry.
-   [ ] Customers can find the restaurant.
-   [ ] Mobile browsing is comfortable.

### Technical quality

-   [ ] Production build passes.
-   [ ] No TypeScript errors.
-   [ ] No critical browser errors.
-   [ ] No horizontal overflow.
-   [ ] Accessibility passes.
-   [ ] SEO is correct.
-   [ ] Performance targets are met.
-   [ ] QR refill application works.
-   [ ] Production deployment is verified.

------------------------------------------------------------------------

# 10. PROJECT EXECUTION ORDER

    Order Phase                                Priority
  ------- ------------------------------------ ----------
        0 Backup and baseline                  Critical
        1 Art direction                        Critical
        2 Photography and assets               Critical
        3 Header and navigation                High
        4 Hero redesign                        Critical
        5 Menu redesign                        Critical
        6 Group estimator                      High
        7 Side dishes                          High
        8 Promotions and rewards               Medium
        9 Location and reservation             Critical
       10 Responsive design                    Critical
       11 Accessibility, SEO and performance   Critical
       12 Regression testing                   Critical
       13 Owner approval and deployment        Critical

**Execution rule:** Follow the order above. Do not skip directly to
deployment or start unrelated backend improvements during the redesign.

**Expected final result:** A premium, distinctive, mobile-friendly
SamgyupBob restaurant website that makes the food, menu and reservation
experience the center of attention while keeping the existing refill
system intact.
