import { supabaseAs } from "@/lib/supabase";
import { inventorySchema } from "@/schema/inventory";

//Route params
interface RouteProps {
  params: Promise<{ id: string }>;
}

//Update an item
export const PATCH = async (request: Request, { params }: RouteProps) => {
  //Must be logged in
  const authHeader = request.headers.get("Authorization");
  if (!authHeader) {
    return Response.json({ error: "Log in first." }, { status: 401 });
  }
  const { id } = await params;
  const body = await request.json();
  const result = inventorySchema.safeParse(body);
  //Bad input
  if (!result.success) {
    return Response.json(
      { error: result.error.issues[0].message },
      { status: 404 },
    );
  }
  //Update the item as the logged in user
  const { data, error } = await supabaseAs(authHeader)
    .from("inventory")
    .update({
      name: result.data.name,
      category: result.data.category,
      par: Number(result.data.par),
      stock: Number(result.data.stock),
      price: Number(result.data.price),
    })
    .eq("id", id)
    .select();

  if (error) {
    return Response.json({ error: error.message }, { status: 404 });
  }
  //No item with that id
  if (data.length === 0) {
    return Response.json(
      { error: "No inventory item with that id." },
      { status: 404 },
    );
  }
  return Response.json(data[0]);
};

//Delete an item
export const DELETE = async (request: Request, { params }: RouteProps) => {
  //Must be logged in
  const authHeader = request.headers.get("Authorization");

  if (!authHeader) {
    return Response.json({ error: "log in first." }, { status: 401 });
  }
  const { id } = await params;

  //Delete the item as the logged in user
  const { data, error } = await supabaseAs(authHeader)
    .from("inventory")
    .delete()
    .eq("id", id)
    .select();

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  //No item with that id
  if (data.length === 0) {
    return Response.json({ error: "No staff with that id." }, { status: 404 });
  }
  return Response.json({ message: "Item Deleted." });
};
