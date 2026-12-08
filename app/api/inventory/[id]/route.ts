/**
 * File: app/api/inventory/[id]/route.ts
 * Author: Noah Urbano
 * Date: December 7, 2026
 * This route reads, replaces, updates and deletes one inventory item.
 * It receives the item id in the URL, and a JSON body for PUT and PATCH.
 * Both roles can read an item, but only the owner can replace or delete it.
 * A manager can only update the stock and discount fields with PATCH.
 * It returns the item, a message after deleting, or an error like 403 or 404.
 */
import { createClient } from "@/app/lib/supabase/server";
import {
  forbidden,
  getCurrentUser,
  isOwner,
  unauthorized,
} from "@/app/lib/auth";
import {
  badRequest,
  dbError,
  notFound,
  parseId,
  readJson,
} from "@/app/lib/api";
import {
  inventoryPatchSchema,
  inventorySchema,
  MANAGER_FIELDS,
} from "@/schema/inventory";

// Route params
interface RouteProps {
  params: Promise<{ id: string }>;
}

// Get one item
export const GET = async (_request: Request, { params }: RouteProps) => {
  const id = parseId((await params).id);
  if (id === null) return badRequest("Invalid item id.");

  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  if (!user) return unauthorized();

  const { data, error } = await supabase
    .from("inventory")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) return dbError(error);
  if (!data) return notFound();

  return Response.json(data);
};

// Replace item (owner only)
export const PUT = async (request: Request, { params }: RouteProps) => {
  const id = parseId((await params).id);
  if (id === null) return badRequest("Invalid item id.");

  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  if (!user) return unauthorized();
  if (!isOwner(user)) return forbidden("Only the owner can replace an item.");

  const result = inventorySchema.safeParse(await readJson(request));
  if (!result.success) return badRequest(result.error);

  const { data, error } = await supabase
    .from("inventory")
    .update(result.data)
    .eq("id", id)
    .select()
    .maybeSingle();
  if (error) return dbError(error);
  if (!data) return notFound();

  return Response.json(data);
};

// Update item
export const PATCH = async (request: Request, { params }: RouteProps) => {
  const id = parseId((await params).id);
  if (id === null) return badRequest("Invalid item id.");

  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  if (!user) return unauthorized();

  const result = inventoryPatchSchema.safeParse(await readJson(request));
  if (!result.success) return badRequest(result.error);

  if (!isOwner(user)) {
    const allowed: readonly string[] = MANAGER_FIELDS;
    const blocked = Object.keys(result.data).filter(
      (field) => !allowed.includes(field),
    );
    if (blocked.length > 0) {
      return forbidden(
        `Managers can only change stock and discounts (not ${blocked.join(", ")}).`,
      );
    }
  }

  const { data, error } = await supabase
    .from("inventory")
    .update(result.data)
    .eq("id", id)
    .select()
    .maybeSingle();
  if (error) return dbError(error);
  if (!data) return notFound();

  return Response.json(data);
};

// Delete item (owner only)
export const DELETE = async (_request: Request, { params }: RouteProps) => {
  const id = parseId((await params).id);
  if (id === null) return badRequest("Invalid item id.");

  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  if (!user) return unauthorized();
  if (!isOwner(user)) return forbidden("Only the owner can delete items.");

  // Returns the deleted row so we know it existed
  const { data, error } = await supabase
    .from("inventory")
    .delete()
    .eq("id", id)
    .select();
  if (error) return dbError(error);
  if (data.length === 0) return notFound();

  return Response.json({ message: "Item deleted." });
};
