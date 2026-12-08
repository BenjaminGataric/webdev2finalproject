/**
 * File: app/api/auth/signup/route.ts
 * Author: Noah Urbano
 * Date: December 7, 2026
 * This route creates a new account with Supabase Auth.
 * It receives an email, password and username.
 * It checks the input, then signs the user up and saves their username.
 * The database then makes their profile, and the first account becomes the owner.
 * It returns the new user's details, or an error if the input is bad or the email is taken.
 */
import { createClient } from "@/app/lib/supabase/server";
import { signupSchema } from "@/schema/authentication";
import { badRequest, readJson } from "@/app/lib/api";

// Sign up
export const POST = async (request: Request) => {
  const result = signupSchema.safeParse(await readJson(request));
  if (!result.success) return badRequest(result.error);

  const { email, password, username } = result.data;
  const supabase = await createClient();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { username } }, // Saved to the profile
  });

  if (error || !data.user) {
    return badRequest(error?.message ?? "Could not create the account.");
  }

  return Response.json(
    {
      id: data.user.id,
      email: data.user.email,
      username,
      // True if they still need to confirm their email
      needsEmailConfirmation: data.session === null,
    },
    { status: 201 },
  );
};
