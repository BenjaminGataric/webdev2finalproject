import { z } from "zod";
//Inventory item rules
export const inventorySchema = z.object({
  name: z.string().min(1, { error: "Cannot be empty." }),
  category: z.string().min(1, { error: "Must have a category." }),
  par: z.string({ error: "Must be a number." }),
  stock: z.string(),
  price: z.string().regex(/^[1-9]\d{0,4}$/, { error: "Price cannot be 0" }),
});

//Type for the form, made from the schema
export type InventoryInput = z.infer<typeof inventorySchema>;
