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
    .from("staff")
    .update({ id: result.data.email })
    .eq("id", id)
    .select();

  if (error) {
    return Response.json({ error: error.message }, { status: 404 });
  }
  return Response.json(data[0]);
};
