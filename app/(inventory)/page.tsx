import { Button } from "@/components/ui/button";
import { Link } from "lucide-react";

export default function InventoryManager() {
  return (
    <div>
      <div>
        <h1>Main dashboard will go here</h1>
      </div>
      <div>
        <Link href="/app">
          <Button>go back</Button>
        </Link>
      </div>
    </div>
  );
}
