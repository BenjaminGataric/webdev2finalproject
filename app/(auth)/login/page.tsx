import { Field, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import Link from "next/link";
export default function Home() {
  return (
    <div>
      <div>
        <h1>LogIn goes here</h1>
      </div>
      <div>
        <Link href="/">
          <Button variant="outline">go back</Button>
        </Link>
      </div>
    </div>
  );
}
