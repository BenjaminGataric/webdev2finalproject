/**
 * File: data/inventory.ts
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
  category: string;
  par: number;
  stock: number;
  price: number;
}

export const inventory: Inventory[] = [];
