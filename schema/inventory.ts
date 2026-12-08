/**
 * File: schema/inventory.ts
 * Author: Noah Urbano
 * Date: December 7, 2026
 * This file defines the zod rules for inventory items, sales and roles.
 * It receives the data sent to the POST, PUT and PATCH routes.
 * It checks that stock and prices are not negative and counts are whole numbers.
 * It makes sure a discount price is lower than the normal price.
 * It also lists the only fields a manager is allowed to change.
 * It returns clean data for the route, or the first error message.
 */
import { z } from "zod";

const dateString = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, { error: "Dates must look like YYYY-MM-DD." });

const money = z
  .number({ error: "Price must be a number." })
  .min(0, { error: "Price can't be negative." });

// Item fields
const inventoryFields = z.object({
  name: z
    .string({ error: "Item must have a name." })
    .trim()
    .min(1, { error: "Item must have a name." }),
  category: z.string().trim(),
  par: z
    .number()
    .int({ error: "Par must be a whole number." })
    .min(0, { error: "Par can't be negative." }),
  stock: z
    .number()
    .int({ error: "Stock must be a whole number." })
    .min(0, { error: "Stock can't be negative." }),
  price: money,
  discount_price: money.nullable(),
  discount_until: dateString.nullable(),
  list_date: dateString,
});

// New or replaced item
export const inventorySchema = inventoryFields
  .extend({
    category: inventoryFields.shape.category.default(""),
    par: inventoryFields.shape.par.default(0),
    stock: inventoryFields.shape.stock.default(0),
    price: inventoryFields.shape.price.default(0),
    discount_price: inventoryFields.shape.discount_price.default(null),
    discount_until: inventoryFields.shape.discount_until.default(null),
    list_date: inventoryFields.shape.list_date.optional(), // Defaults to today
  })
  .refine(
    (item) => item.discount_price === null || item.discount_price < item.price,
    {
      error: "Discount price must be lower than the normal price.",
      path: ["discount_price"],
    },
  );

// Item update
export const inventoryPatchSchema = inventoryFields
  .partial()
  .refine((item) => Object.keys(item).length > 0, {
    error: "Send at least one field to update.",
  });

// Fields a manager can change
export const MANAGER_FIELDS = [
  "stock",
  "discount_price",
  "discount_until",
] as const;

// New sale
export const saleSchema = z.object({
  item_id: z.number().int().positive({ error: "Pick an item." }),
  quantity: z
    .number()
    .int({ error: "Quantity must be a whole number." })
    .min(1, { error: "Quantity must be at least 1." }),
});

// Role change
export const roleSchema = z.object({
  role: z.enum(["owner", "manager"], {
    error: "Role must be owner or manager.",
  }),
});

export type InventoryInput = z.infer<typeof inventorySchema>;
export type InventoryPatch = z.infer<typeof inventoryPatchSchema>;
export type SaleInput = z.infer<typeof saleSchema>;
