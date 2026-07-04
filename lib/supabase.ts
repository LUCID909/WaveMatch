// lib/supabase.ts
//
// Not wired into the app by default — the app currently runs on the
// JSON file data layer in lib/db.ts so you can edit everything without
// any backend setup. When you're ready to go live with real persistence,
// auth, and image uploads:
//
// 1. Create a Supabase project, run supabase/schema.sql against it.
// 2. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local
// 3. Rewrite the functions in lib/db.ts to call supabase.from(...) instead
//    of reading/writing JSON files. The function names and return shapes
//    in lib/db.ts already match the table layout below, so callers
//    (pages, API routes, the admin dashboard) don't need to change.

import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
