"use client";
// Auth Provider
// Ben Gataric
// Tracks the user's Supabase session when they log in or out
// Shares the current session with components throughout the app
import { useEffect, useState, createContext } from "react";
import { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

interface AuthContextValue {
  session: Session | null;
}

export const AuthContext = createContext<AuthContextValue>({
  session: null,
});

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  // Authentication
  const [session, setSession] = useState<Session | null>(null);

  // Listens for the Authentication from the SQL server
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, newSession) => {
      setSession(newSession);
    });

    // Removes the Authentication listner when it is no longer in use
    return () => data.subscription.unsubscribe();
  }, []);
 // wraps Authentication
  return <AuthContext value={{ session }}>{children}</AuthContext>;
};

export default AuthProvider;
