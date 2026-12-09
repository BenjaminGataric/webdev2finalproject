/**
 * File: Header.tsx
 * Contributors: Devon H.
 * Notes: The header component is used throughout the webapplication and shows the title of our application as well as the log in and log out button for users. The header also features the users email when they are logged in, while no email will be displayed if the user is not logged in.
 */

"use client";
import Link from "next/link";
import { useContext } from "react";
import { AuthContext } from "./AuthProvider";
import { supabase } from "@/lib/supabase";

const Header = () => {
  const { session } = useContext(AuthContext);

  const handleLogOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <header className="bg-[#a46c49]">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-lg font-bold text-[#ede5d8]">
          Liquor Management System
        </h1>
        {/* <span className="text-xs font-semibold text-slate-800 bg-slate-200 py-1 px-3 rounded-full">
          Booze Inc.
        </span> */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-[#e7dfd3]">{session?.user.email}</span>
          <button
            onClick={handleLogOut}
            className="text-sm font-semibold text-[#ede4d8] border border-[#ede4d8] px-3 py-1 rounded-full cursor-pointer hover:text-[#a46c49] hover:bg-[#ede4d8] hover:font-bold"
          >
            Log Out
          </button>
        <Link
          href="login"
          className="text-sm font-semibold text-[#a46c49] bg-[#ede4d8] px-4 py-1.5 rounded-full hover:text-[#ede4d8] hover:bg-[#a46c49] border hover:border-[#ede4d8] hover:font-bold"
          >
            Log in
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
