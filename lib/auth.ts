/**
 * File: lib/auth.ts
 * Author: Noah Urbano
 * Date: December 7, 2026
 * This file handles login and role checks for the API routes.
 * It receives a Supabase client for the current request.
 * It asks Supabase Auth who is logged in and reads their role from the profiles table.
 * It returns the user's id, email, username and role, or null if nobody is logged in.
 * It also provides the 401 and 403 responses every route uses.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Role } from "@/data/users";

export interface CurrentUser {
  id: string;
  email: string | null;
  username: string | null;
  role: Role;
}

// Get the logged in user
export async function getCurrentUser(
  supabase: SupabaseClient,
): Promise<CurrentUser | null> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("username, role")
    .eq("id", user.id)
    .maybeSingle();

  return {
    id: user.id,
    email: user.email ?? null,
    username: profile?.username ?? null,
    // Default to manager if there is no profile
    role: profile?.role === "owner" ? "owner" : "manager",
  };
}

export const isOwner = (user: CurrentUser) => user.role === "owner";

// Not logged in (401)
export const unauthorized = () =>
  Response.json({ error: "You must be logged in." }, { status: 401 });

// Wrong role (403)
export const forbidden = (message = "Only the owner can do this.") =>
  Response.json({ error: message }, { status: 403 });
