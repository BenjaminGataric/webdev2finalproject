/**
 * File: lib/api.ts
 * Author: Noah Urbano
 * Date: December 7, 2026
 * This file holds small helpers that every API route uses.
 * It receives the request body, the id from the URL, or an error from Supabase.
 * It safely reads JSON so bad input doesn't crash the route.
 * It turns the URL id into a number and checks that it is valid.
 * It returns the right error response, such as 400 for bad input or 403 for no permission.
 */
import type { PostgrestError } from "@supabase/supabase-js";
import type { ZodError } from "zod";

// Read the JSON body
export async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

// Check the id from the URL
export function parseId(raw: string): number | null {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// Bad input (400)
export const badRequest = (error: ZodError | string) =>
  Response.json(
    { error: typeof error === "string" ? error : error.issues[0].message },
    { status: 400 },
  );

export const notFound = (message = "Item not found.") =>
  Response.json({ error: message }, { status: 404 });

// Database errors
// Bad data is 400, no permission is 403, anything else is 500
export function dbError(
  error: PostgrestError | { message: string; code?: string },
) {
  const status =
    error.code === "23514" ||
    error.code === "23505" ||
    error.code === "23503" ||
    error.code === "22P02"
      ? 400
      : error.code === "42501"
        ? 403
        : 500;
  return Response.json({ error: error.message }, { status });
}
