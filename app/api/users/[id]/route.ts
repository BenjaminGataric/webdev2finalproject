/**
 * File: app/api/users/[id]/route.ts
 * Author: Noah Urbano
 * Date: December 7, 2026
 * This route changes a user's role.
 * It receives the user's id in the URL and the new role, owner or manager.
 * Only the owner can change roles, and they can't change their own.
 * This makes sure the app always has at least one owner.
 * It returns the updated user, or an error if the id or role is bad.
 */
import { createClient } from "@/app/lib/supabase/server";
import {
  forbidden,
  getCurrentUser,
  isOwner,
  unauthorized,
} from "@/app/lib/auth";
import { badRequest, dbError, notFound, readJson } from "@/app/lib/api";
import { roleSchema } from "@/schema/inventory";

// Route params
interface RouteProps {
  params: Promise<{ id: string }>;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Change role (owner only)
export const PATCH = async (request: Request, { params }: RouteProps) => {
  const { id } = await params;
  if (!UUID.test(id)) return badRequest("Invalid user id.");

  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  if (!user) return unauthorized();
  if (!isOwner(user)) return forbidden("Only the owner can change roles.");
  if (id === user.id) return badRequest("You can't change your own role.");

  const result = roleSchema.safeParse(await readJson(request));
  if (!result.success) return badRequest(result.error);

  const { data, error } = await supabase
    .from("profiles")
    .update({ role: result.data.role })
    .eq("id", id)
    .select("id, username, role")
    .maybeSingle();
  if (error) return dbError(error);
  if (!data) return notFound("User not found.");

  return Response.json(data);
};
