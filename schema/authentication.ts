/**
 * File: schema/authentication.ts
 * Author: Noah Urbano
 * Date: December 7, 2026
 * This file defines the zod rules for signing up and logging in.
 * It receives the data sent to the sign up and log in routes.
 * It checks that the email is valid and the username is not empty.
 * It checks that the password is at least 8 characters when signing up.
 * It returns clean data for the route, or an error message to show under the field.
 */
import { z } from "zod";

// Sign up
export const signupSchema = z.object({
  email: z.email({ error: "Enter a valid email." }),
  password: z
    .string({ error: "Password must be filled in." })
    .min(8, { error: "Password must be 8 characters long." }),
  username: z
    .string({ error: "Username must be filled in." })
    .trim()
    .min(1, { error: "Username must be filled in." }),
});

// Log in
export const loginSchema = z.object({
  email: z.email({ error: "Enter a valid email." }),
  password: z
    .string({ error: "Password must be filled in." })
    .min(1, { error: "Password must be filled in." }),
});

export type SignupSchema = z.infer<typeof signupSchema>;
export type LoginSchema = z.infer<typeof loginSchema>;
