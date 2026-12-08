"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useContext } from "react";
import { AuthContext } from "./AuthProvider";
import { supabase } from "@/lib/supabase";

const Header = () => {
  const { session } = useContext(AuthContext);

  const handleLogOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-lg font-bold text-slate-800">
          Liquor Management System
        </h1>
        {/* <span className="text-xs font-semibold text-slate-800 bg-slate-200 py-1 px-3 rounded-full">
          Booze Inc.
        </span> */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-600">{session?.user.email}</span>
          <button
            onClick={handleLogOut}
            className="text-sm font-semibold text-slate-7000 border border-slate-300 px-3 py-1 rounded-full cursor-pointer"
          >
            Log Out
          </button>
        </div>
        <Link
          href="login"
          className="text-sm font-semibold text-white bg-blue-600 px-4 py-1.5 rounded-full"
        >
          Log in
        </Link>
      </div>
    </header>
  );
};

export default Header;
