# Table QR refills (guest site)

Guests scan the QR on their table, pick refill items from their package, and send. The request is saved to `refill_requests`. The POS app picks it up and sends it to the kitchen. This site never writes orders or kitchen tickets.

## Setup

1. **Database.** Run `refill_qr_phase_R1.sql` in Supabase (already done).
2. **Deploy.** Push this folder to GitHub, import it in Vercel (framework: Next.js), and add two environment variables under Project > Settings > Environment Variables:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_KEY` (the service role key; never prefix it with `NEXT_PUBLIC_`)
3. **Make the QR codes.** On your computer, in this folder:
   ```
   npm install
   cp .env.example .env.local     # fill in the three values; SITE_URL is your Vercel or domain address
   npm run qr
   ```
   Open `out/qr-sheet.html` in a browser and print. `out/qr/` also has one PNG per table, and `out/links.txt` lists each table's link for testing without scanning.
   - Replace a QR (lost, damaged, leaked): `npm run qr -- --reissue 5,6`. The old codes stop working.
   - Keep `out/` private and out of git. Each code is a live key to that table's refill page.

## Before you put QR codes on tables

The POS app handler does not exist yet. Until it does, requests sit in `refill_requests` as `pending`, and guests will see "Still waiting for staff". Test the site now (see below), but do not put QR codes on real tables until the app side ships.

## Testing before the app handler exists

1. In the POS, open a samgyup session on a table (with guests on a package that has items).
2. Open that table's QR link on your phone and send a request.
3. In Supabase, check the `refill_requests` table: one row, `pending`, with the product ids and quantities.
4. Try: double tap Send, send twice quickly (second should be refused for 60 seconds), stop and bill the table then reload the page ("isn't open yet").

## Rules the server enforces

- Token must match an active table; the table must have an open session.
- Items must be in the allowed set for that session's packages; max 8 items, 3 of each, per request.
- One request per table per 60 seconds; at most 2 pending or processing at once.
- Same `client_request_id` returns the existing request (no duplicates).
- The guest only ever sees: waiting, sent, or "ask your server". Never counts or allowances.

## Assumed columns (change `lib/refill.ts` if yours differ)

`products`: `id`, `name`, `image_url`, `is_active`, `is_available`.
