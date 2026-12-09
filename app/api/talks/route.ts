import { supabase, supabaseAs } from "@/lib/supabase";
import { inventorySchema } from "@/schema/inventory";

// Get all items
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

//Add an item
export const POST = async (request: Request) => {
  //Must be logged in
  const authHeader = request.headers.get("Authorization");
  if (!authHeader) {
    return Response.json({ error: "Log in first." }, { status: 401 });
  }
  const body = await request.json();
  const result = inventorySchema.safeParse(body);

  //Bad input
  if (!result.success) {
    return Response.json(
      { error: result.error.issues[0].message },
      { status: 400 },
    );
  }
  //Save the item as the logged in user
  const { data, error } = await supabaseAs(authHeader)
    .from("inventory")
    .insert({
      name: result.data.name,
      category: result.data.category,
      par: Number(result.data.par),
      stock: Number(result.data.stock),
      price: Number(result.data.price),
    })
    .select()
    .single();
  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  return Response.json(data, { status: 201 });
};
