import { z } from "zod";
export const inventorySchema = z.object({
  id: z.number().min(1, { error: "Must have an ID." }),
  name: z.string().min(1, { error: "Cannot be empty." }),
  par: z.number({ error: "Must be a number." }),
  stock: z.number({ error: "Must be a number."}),
  // category: z.string().min(1, { error: "Must have a category." }),
  // price: z.number({ error: "Must have a price." }),
});

export type InventoryInput = z.infer<typeof inventorySchema>;
