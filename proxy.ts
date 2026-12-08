/**
 * File: proxy.ts
 * Author: Noah Urbano
 * Date: December 7, 2026
 * This file runs before every page loads.
 * It receives the request and the user's login cookies.
 * It refreshes the login session so users don't get logged out while using the app.
 * It sends logged out users to the log in page, and only lets the owner open admin pages.
 * It returns the page, or a redirect if the user isn't allowed there.
 */
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// Public pages
const PUBLIC_PATHS = ["/", "/login", "/signup"];
const AUTH_PATHS = ["/login", "/signup"];

// Page protection
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        // Save refreshed cookies
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // Check who is logged in
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const path = request.nextUrl.pathname;

  // Redirect helper
  const redirectTo = (target: string) => {
    const url = request.nextUrl.clone();
    url.pathname = target;
    url.search = "";
    const redirect = NextResponse.redirect(url);
    response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
    return redirect;
  };

  // API routes do their own checks
  if (path.startsWith("/api")) return response;

  // Protected pages
  if (!user && !PUBLIC_PATHS.includes(path)) return redirectTo("/login");

  // Already logged in
  if (user && AUTH_PATHS.includes(path)) return redirectTo("/manager");

  // Admin pages (owner only)
  if (user && path.startsWith("/admin")) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();
    if (profile?.role !== "owner") return redirectTo("/manager");
  }

  return response;
}

export const config = {
  // Skip static files
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
