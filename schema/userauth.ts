import { z } from "zod";

export const registerSchema = z.object({
  username: z.string().min(1, { error: "Area must be filled in." }),
  password: z.string().min(8, { error: "Password must be 8 characters long." }),
});

export type RegisterSchema = z.infer<typeof registerSchema>;
