import { supabase, supabaseAs } from "@/lib/supabase";
import {}

export const GET = async () => {
    const {data, error } = await supabase.from("talks").select("*").order("id");
    if (error) {
        return Response.json({ error: error.message}, { status: 500 });
    }
    return Response.json(data)
};


export const POST = async (request: Request) => {
  const body = await request.json();
  const result = movieSchema.safeParse(body);

  // bad input -> send back the first validation message with a 400
  if (!result.success) {
    return Response.json(
      { error: result.error.issues[0].message },
      { status: 400 },
    );
  }