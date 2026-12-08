import { z } from "zod";
export const inventorySchema = z.object({
  id: z.number().min(1, { error: "Must have an ID." }),
  name: z.string().min(1, { error: "Cannot be empty." }),
  category: z.string().min(1, { error: "Must have a category." }),
  par: z.string({ error: "Must be a number." }),
  stock: z.string(),
  price: z.string({ error: "Must have a price." }),
});

export type InventoryInput = z.infer<typeof inventorySchema>;
