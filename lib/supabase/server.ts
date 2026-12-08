/**
 * File: app/lib/supabase/server.ts
 * Author: Noah Urbano
 * Date: December 7, 2026
 * This file makes a Supabase client for code that runs on the server.
 * It receives the Supabase URL and key from .env.local and the request's cookies.
 * It reads the login session from the cookies and saves refreshed cookies back.
 * This means every database call runs as the logged in user, so the database rules apply.
 * It returns a new client for every request, so users never share a session.
 */
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// Server client
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Server components can't set cookies, the proxy refreshes them instead
          }
        },
      },
    },
  );
}
