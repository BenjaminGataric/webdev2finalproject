/**
 * File: app/api/users/route.ts
 * Author: Noah Urbano
 * Date: December 7, 2026
 * This route lists every user and their role.
 * It receives no data besides the login cookies.
 * Only the owner is allowed to see this list.
 * It reads the profiles table, and passwords are never stored there.
 * It returns each user's id, username, role and sign up date.
 */
import { createClient } from "@/app/lib/supabase/server";
import {
  forbidden,
  getCurrentUser,
  isOwner,
  unauthorized,
} from "@/app/lib/auth";
import { dbError } from "@/app/lib/api";

// Get all users (owner only)
export const GET = async () => {
  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  if (!user) return unauthorized();
  if (!isOwner(user)) return forbidden("Only the owner can see all users.");

  const { data, error } = await supabase
    .from("profiles")
    .select("id, username, role, created_at")
    .order("username");
  if (error) return dbError(error);

  return Response.json(data);
};
