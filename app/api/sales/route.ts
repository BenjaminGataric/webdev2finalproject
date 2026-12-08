/**
 * File: app/api/sales/route.ts
 * Author: Noah Urbano
 * Date: December 7, 2026
 * This route gets sales and logs new sales.
 * GET receives an optional from and to date, and POST receives an item id and quantity.
 * The owner sees every sale, but a manager only sees their own.
 * POST uses the record_sale database function to lower the stock and save the sale together.
 * This stops two people from selling the last item at the same time.
 * It returns the list of sales, the new sale, or an error if there isn't enough stock.
 */
import { createClient } from "@/app/lib/supabase/server";
import { getCurrentUser, unauthorized } from "@/app/lib/auth";
import { badRequest, dbError, notFound, readJson } from "@/app/lib/api";
import { saleSchema } from "@/schema/inventory";

const isDate = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value);

// Get sales
export const GET = async (request: Request) => {
  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  if (!user) return unauthorized();

  const params = new URL(request.url).searchParams;
  const from = params.get("from");
  const to = params.get("to");
  if ((from && !isDate(from)) || (to && !isDate(to))) {
    return badRequest("from and to must look like YYYY-MM-DD.");
  }

  let query = supabase
    .from("sales")
    .select("*")
    .order("sold_at", { ascending: false });
  if (from) query = query.gte("sold_at", `${from}T00:00:00`);
  if (to) query = query.lte("sold_at", `${to}T23:59:59.999`);

  const { data, error } = await query;
  if (error) return dbError(error);
  return Response.json(data);
};

// Log a sale
export const POST = async (request: Request) => {
  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  if (!user) return unauthorized();

  const result = saleSchema.safeParse(await readJson(request));
  if (!result.success) return badRequest(result.error);

  const { data, error } = await supabase.rpc("record_sale", {
    p_item_id: result.data.item_id,
    p_quantity: result.data.quantity,
  });

  if (error) {
    // Sale errors
    if (error.message.includes("Not enough stock")) {
      return Response.json({ error: "Not enough stock." }, { status: 409 });
    }
    if (error.message.includes("Item not found")) return notFound();
    if (error.message.includes("Quantity")) return badRequest(error.message);
    return dbError(error);
  }

  return Response.json(data, { status: 201 });
};
