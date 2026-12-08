import { loginSchema } from "@/schema/login";
import { supabase, supabaseAs } from "@/lib/supabase";
const authHeader = request.headers.get("Authorization");

// Add to Post function
// if (!authHeader) {
//   return Response.json({ error: "Log in first." }, { status: 401 });
// }
