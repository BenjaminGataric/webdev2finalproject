import { supabaseAs } from "@/lib/supabase";
import { loginSchema } from "@/schema/login";

interface RouteProps {
  params: Promise<{ id: string }>;
}

export const PATCH = async (request: Request, { params }: RouteProps) => {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader) {
    return Response.json({ error: "Log in first." }, { status: 401 });
  }
  const { id } = await params;
  const body = await request.json();
  const result = loginSchema.safeParse(body);
  if (!result.success) {
    return Response.json(
      { error: result.error.issues[0].message },
      { status: 404 },
    );
  }
  const { data, error } = await supabaseAs(authHeader)
    .from("inventory")
    .update({ id: result.data.email })
    .eq("id", id)
    .select();

  if (error) {
    return Response.json({ error: error.message }, { status: 404 });
  }
  if (data.length === 0) {
    return Response.json(
      { error: "No account with that id." },
      { status: 404 },
    );
  }
  return Response.json(data[0]);
};

export const DELETE = async (request: Request, { params }: RouteProps) => {
  const authHeader = request.headers.get("Authorization");

  if (!authHeader) {
    return Response.json({ error: "log in first." }, { status: 401 });
  }
  const { id } = await params;

  const { data, error } = await supabaseAs(authHeader)
    .from("inventory")
    .delete()
    .eq("id", id)
    .select();

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  if (data.length === 0) {
    return Response.json({ error: "No staff with that id." }, { status: 404 });
  }
  return Response.json({ message: "Item Deleted." });
};
