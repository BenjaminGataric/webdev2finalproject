/**
 * File: app/api/auth/logout/route.ts
 * Author: Noah Urbano
 * Date: December 7, 2026
 * This route logs the current user out.
 * It receives no data besides the login cookies.
 * It ends the session in Supabase and clears the cookies.
 * After this, protected pages send the user back to the log in page.
 * It returns a message saying the user was logged out.
 */
import { createClient } from "@/app/lib/supabase/server";
import { dbError } from "@/app/lib/api";

// Log out
export const POST = async () => {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();
  if (error) return dbError(error);
  return Response.json({ message: "Logged out." });
};
