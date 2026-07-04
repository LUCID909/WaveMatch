# WaveMatch

Tinder-style surf coach matching for South Morocco. Next.js 14 (App Router),
TypeScript, Tailwind, Framer Motion.

## Running it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. No environment variables or database are
required to run the full app — coach profiles, locations and bookings are
stored as JSON files in `/data` and read/written directly from disk.

## How to edit everything yourself

You have two ways to edit content. Use whichever is faster for what you're doing.

### 1. The admin dashboard (recommended for day-to-day edits)

Go to `/admin`. From there you can:

- See every coach profile, published or draft
- Click into any coach to edit **every field** — name, bio, photos, gallery,
  languages, tags, price, certifications, boards, extras, booking types,
  WhatsApp number, and available time slots
- Toggle a coach between **Draft** and **Published** — drafts never show up
  in matching or on location pages, so you can build a profile safely before
  it goes live
- Create a brand new coach from scratch with **New coach profile**
- Delete a coach
- View and accept/reject bookings at `/admin/bookings`

Every save in the admin dashboard writes directly to the matching file in
`/data/coaches/{id}.json` — there's no separate "publish" step or build
required, changes are live immediately.

### 2. Editing the JSON files directly

Every coach is one file: `/data/coaches/{coach-id}.json`. Every location is
one file: `/data/locations/{location-id}.json`. Open any of them in a text
editor and change whatever you want — the shape of each file is documented
in `/lib/types.ts`. This is often faster than the UI if you're bulk-editing
or pasting in a lot of copy at once.

To add a brand new coach by hand: copy an existing file in `/data/coaches`,
rename it to a new slug (e.g. `amine-tazi.json`), change the `id` field
inside to match the filename, and edit the rest. It'll show up automatically
once `published` is `true`.

To add a new location: same idea, copy a file in `/data/locations`, give it
a new `id`, and it'll get its own SEO page automatically at
`/surf-coach/{id}`.

## Project structure

```
app/
  page.tsx                    Landing page
  onboarding/                 Level → goals → language → budget → destination
  match/                      Tinder-style swipe deck
  matches/                    List of coaches you swiped right on
  coach/[id]/                 Full coach profile (public, SEO-indexed)
  booking/[coachId]/          Booking flow
  surf-coach/                 SEO location pages (index + per-location)
  admin/                      Admin dashboard
    coach/[id]/                 Coach profile editor (also handles "new")
    bookings/                   Accept/reject bookings
  api/                        Route handlers backing all of the above
data/
  coaches/*.json               One file per coach — edit directly or via /admin
  locations/*.json             One file per location
  bookings/*.json              Created automatically when someone books
lib/
  types.ts                    Single source of truth for data shapes
  db.ts                       Data access layer (currently file-based)
  supabase.ts                 Supabase client, not wired in yet
supabase/
  schema.sql                  SQL schema matching lib/types.ts, for when
                               you're ready to move off JSON files
```

## Moving to real persistence (Supabase)

The JSON file layer in `lib/db.ts` is a deliberate stand-in so you can run
and edit everything with zero setup. When you're ready to support concurrent
real users (coach logins, real-time availability, etc.):

1. Create a Supabase project and run `supabase/schema.sql` against it.
2. Fill in `.env.local` (copy `.env.local.example`).
3. Rewrite the functions in `lib/db.ts` to call `supabase.from(...)` instead
   of reading/writing files. Keep the same function names and return shapes
   — nothing else in the app needs to change, since every page and API route
   only ever imports from `lib/db.ts`.
4. Add Supabase Auth so each coach can only edit their own profile (the RLS
   policies for this are already in `schema.sql`).

## Not wired up yet

These were in the original brief but need real API keys/accounts you'll
need to provide — the code is structured so they're a clean addition, not a
rewrite:

- **Stripe** — booking confirms right now without payment; add a Stripe
  Checkout session in `app/api/bookings/route.ts`.
- **Mapbox / surf spot map** — `lib/types.ts` and the location data already
  have everything needed (descriptions, wave type) to plot pins.
- **Surf forecast (wave height/wind/tide)** — would call a provider like
  Surfline or Open-Meteo's marine API from a new `/api/forecast` route.
- **WhatsApp/email notifications** — booking confirmations are currently
  manual (the coach sees the booking in `/admin/bookings`); see
  `.env.local.example` for where to plug in a provider.
- **Coach analytics** — booking data is already structured for this; would
  add a charts view in `/admin` once there's real volume.

## Deploying

This is a stock Next.js App Router project — push to GitHub and import into
Vercel, no special configuration needed beyond the env vars above if/when
you add them.
