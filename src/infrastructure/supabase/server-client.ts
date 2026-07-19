import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { env } from "@/infrastructure/config/env";

// Use inside Server Components, Route Handlers, and Server Actions.
// Must be created per-request since it reads the request's cookies.
export async function createSupabaseServerClient() {
  const cookieStore = await cookies();

  return createServerClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          } catch {
            // setAll called from a Server Component (not an Action/Route
            // Handler) — safe to ignore since middleware refreshes sessions.
          }
        },
      },
    },
  );
}
