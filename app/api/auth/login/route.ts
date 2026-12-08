/**
 * File: app/api/auth/login/route.ts
 * Author: Noah Urbano
 * Date: December 7, 2026
 * This route logs a user in with Supabase Auth.
 * It receives an email and password.
 * It checks the input, then signs the user in and saves the session in cookies.
 * It looks up the user's role so the front end knows what to show.
 * It returns the user's id, email, username and role, or a 401 if the details are wrong.
 */
import { createClient } from "@/app/lib/supabase/server";
import { loginSchema } from "@/schema/authentication";
import { badRequest, readJson } from "@/app/lib/api";
import { getCurrentUser } from "@/app/lib/auth";

// Log in
export const POST = async (request: Request) => {
  const result = loginSchema.safeParse(await readJson(request));
  if (!result.success) return badRequest(result.error);

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(result.data);

  if (error) {
    // Same message for a wrong email or password
    return Response.json(
      { error: "Wrong email or password." },
      { status: 401 },
    );
  }

  const user = await getCurrentUser(supabase);
  return Response.json(user);
};
