import { z } from "zod";

//Login rules
export const loginSchema = z.object({
  email: z.email({ error: "Please enter a valid email address." }),
  password: z.string().min(8, { error: "Password must be 8 characters long." }),
});

//Type for the form, made from the schema
export type LoginInput = z.infer<typeof loginSchema>;
