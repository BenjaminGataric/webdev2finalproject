/**
 * File: app/api/reports/sales/route.ts
 * Author: Noah Urbano
 * Date: December 7, 2026
 * This route downloads the sales report as a CSV file.
 * It receives an optional from and to date.
 * Only the owner is allowed to download it.
 * It loads the sales, writes one row per sale and adds a totals row at the bottom.
 * It returns a CSV file that opens in Excel.
 */
import { createClient } from "@/app/lib/supabase/server";
import {
  forbidden,
  getCurrentUser,
  isOwner,
  unauthorized,
} from "@/app/lib/auth";
import { badRequest, dbError } from "@/app/lib/api";
import type { Sale } from "@/data/inventory";

const isDate = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value);

// Format a CSV cell
function csvCell(value: string | number): string {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

// Download sales report (owner only)
export const GET = async (request: Request) => {
  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  if (!user) return unauthorized();
  if (!isOwner(user))
    return forbidden("Only the owner can download sales reports.");

  const params = new URL(request.url).searchParams;
  const from = params.get("from");
  const to = params.get("to");
  if ((from && !isDate(from)) || (to && !isDate(to))) {
    return badRequest("from and to must look like YYYY-MM-DD.");
  }

  let query = supabase.from("sales").select("*").order("sold_at");
  if (from) query = query.gte("sold_at", `${from}T00:00:00`);
  if (to) query = query.lte("sold_at", `${to}T23:59:59.999`);

  const { data, error } = await query;
  if (error) return dbError(error);
  const sales = data as Sale[];

  // Build the rows
  const lines = [["Date", "Item", "Quantity", "Unit Price", "Total"].join(",")];
  let totalQuantity = 0;
  let totalSales = 0;

  for (const sale of sales) {
    totalQuantity += sale.quantity;
    totalSales += Number(sale.total);
    lines.push(
      [
        sale.sold_at.slice(0, 10),
        sale.item_name,
        sale.quantity,
        Number(sale.unit_price).toFixed(2),
        Number(sale.total).toFixed(2),
      ]
        .map(csvCell)
        .join(","),
    );
  }
  lines.push(
    ["TOTAL", "", totalQuantity, "", totalSales.toFixed(2)]
      .map(csvCell)
      .join(","),
  );

  const label = `${from ?? "start"}_to_${to ?? "today"}`;
  return new Response(lines.join("\n") + "\n", {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="sales-report-${label}.csv"`,
    },
  });
};
