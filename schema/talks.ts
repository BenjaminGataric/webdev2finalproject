import { z } from "zod";
export const inventorySchema = z.object({
  id: z.number(1, { error: "Cannot be empty." }),
});
