/**
 * File: data/liquor.ts
 * Author: Noah Urbano
 * Date: December 7, 2026
 * This file defines the types for inventory items and sales.
 * It receives no data, it only describes the shape of the data.
 * The fields match the inventory and sales tables in Supabase.
 * The API routes return data in these shapes, and the front end can use the same types.
 * It exports the Inventory and Sale interfaces.
 */

// Inventory item
export interface Inventory {
  id: number;
  name: string;
  par: number;
  stock: number;
  // category: string;
  // price: number;
  // discount_price: number | null;
  // discount_until: string | null;
  // list_date: string;
  // created_by: string | null;
  // created_at: string;
  // updated_at: string;
}

// Sale
export interface Sale {
  id: number;
  item_id: number | null;
  item_name: string;
  quantity: number;
  unit_price: number;
  total: number;
  sold_by: string | null;
  sold_at: string;
}
export const inventory: Inventory[] = [];
