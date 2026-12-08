import { supabase, supabaseAs } from "@/lib/supabase";
import { loginSchema } from "@/schema/login";

export const GET = async () => {
  const { data, error } = await supabase
    .from("inventory")
    .select("*")
    .order("id");
  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  return Response.json(data);
};

export const POST = async (request: Request) => {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader) {
    return Response.json({ error: "Log in first." }, { status: 401 });
  }
  const body = await request.json();
  const result = loginSchema.safeParse(body);

  if (!result.success) {
    return Response.json(
      { error: result.error.issues[0].message },
      { status: 400 },
    );
  }

  const { data, error } = await supabaseAs(authHeader)
    .from("inventory")
    .insert(result.data)
    .select()
    .single();
  if (error) {
    return Response.json({ error: error.message });
  }
  return Response.json(data, { status: 201 });
};
