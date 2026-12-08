/**
 * File: app/api/inventory/route.ts
 * Author: Noah Urbano
 * Date: December 7, 2026
 * This route gets the inventory list and adds new items.
 * GET receives optional filters for the date, a name search, low stock and discounts.
 * The date filter can be a year, month or day, which gives the day, month and year lists.
 * POST receives a new item, and only the owner is allowed to add one.
 * Each request is async and gets its own Supabase client, so many users can use it at once.
 * It returns the list of items, or the new item after it is created.
 */
import { createClient } from "@/app/lib/supabase/server";
import {
  forbidden,
  getCurrentUser,
  isOwner,
  unauthorized,
} from "@/app/lib/auth";
import { badRequest, dbError, readJson } from "@/app/lib/api";
import { inventorySchema } from "@/schema/inventory";
import type { Inventory } from "@/data/inventory";

// Turn a year, month or day into a date range
function dateRange(value: string): [string, string] | null {
  const pad = (n: number) => String(n).padStart(2, "0");
  const iso = (d: Date) =>
    `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;

  const match = value.match(/^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/);
  if (!match) return null;
  const [, y, m, d] = match;
  const year = Number(y);

  if (d) {
    const start = new Date(Date.UTC(year, Number(m) - 1, Number(d)));
    const end = new Date(Date.UTC(year, Number(m) - 1, Number(d) + 1));
    return [iso(start), iso(end)];
  }
  if (m) {
    const start = new Date(Date.UTC(year, Number(m) - 1, 1));
    const end = new Date(Date.UTC(year, Number(m), 1));
    return [iso(start), iso(end)];
  }
  return [`${year}-01-01`, `${year + 1}-01-01`];
}

// Get inventory list
export const GET = async (request: Request) => {
  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  if (!user) return unauthorized();

  const params = new URL(request.url).searchParams;
  let query = supabase.from("inventory").select("*").order("name");

  // Day, month or year list
  const date = params.get("date");
  if (date) {
    const range = dateRange(date);
    if (!range) return badRequest("date must be YYYY, YYYY-MM or YYYY-MM-DD.");
    query = query.gte("list_date", range[0]).lt("list_date", range[1]);
  }

  // Name search
  const search = params.get("search")?.trim();
  if (search) query = query.ilike("name", `%${search}%`);

  const { data, error } = await query;
  if (error) return dbError(error);

  let items = data as Inventory[];

  // Low stock and discount filters
  if (params.get("low") === "true") {
    items = items.filter((item) => item.stock < item.par);
  }
  if (params.get("discounted") === "true") {
    const today = new Date().toISOString().slice(0, 10);
    items = items.filter(
      (item) =>
        item.discount_price !== null &&
        (item.discount_until === null || item.discount_until >= today),
    );
  }

  return Response.json(items);
};

// Add item (owner only)
export const POST = async (request: Request) => {
  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  if (!user) return unauthorized();
  if (!isOwner(user)) return forbidden("Only the owner can add items.");

  const result = inventorySchema.safeParse(await readJson(request));
  if (!result.success) return badRequest(result.error);

  const { data, error } = await supabase
    .from("inventory")
    .insert(result.data)
    .select()
    .single();
  if (error) return dbError(error);

  return Response.json(data, { status: 201 });
};
