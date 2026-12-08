/**
 * File: app/api/user/route.ts
 * Author: Noah Urbano
 * Date: December 7, 2026
 * This route returns who is logged in right now.
 * It receives no data besides the login cookies.
 * It checks the session with Supabase Auth and reads the user's role.
 * The front end can use the role to decide what to show, like owner only buttons.
 * It returns the user's id, email, username and role, or a 401 if nobody is logged in.
 */
import { createClient } from "@/app/lib/supabase/server";
import { getCurrentUser, unauthorized } from "@/app/lib/auth";

// Get current user
export const GET = async () => {
  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  if (!user) return unauthorized();
  return Response.json(user);
};
