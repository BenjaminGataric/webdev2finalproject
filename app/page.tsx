import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <main className="grid grid-cols-1 ">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-center ">
        <h1 className="text-4xl font-bold text-slate-300">
          Inventory Managment System
        </h1>
      </div>
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center">
        <Link href="/signup">
          <Button variant="ghost" className="w-32 bg-slate-200">
            Sign-Up
          </Button>
        </Link>
      </div>
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center">
        <Link href="/login">
          <Button variant="outline" className="w-32 bg-slate-200">
            Log-In
          </Button>
        </Link>
      </div>
    </main>
  );
}
