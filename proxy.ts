import { createServerClient } from "@supabase/ssr";
import { isAuthRetryableFetchError } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { getCookieOptions, getSupabaseConfig } from "@/lib/supabase/config";

/** Every other page and API route needs a logged-in user. */
const PUBLIC_PATHS = ["/login", "/signup", "/auth/confirm"];

/** Refreshes the session and keeps logged-out visitors away from protected routes. */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const isPublic = PUBLIC_PATHS.includes(pathname);
  let response = NextResponse.next({ request });

  /** Any other response must also carry the refreshed session. */
  function withSession(other: NextResponse) {
    response.cookies.getAll().forEach((cookie) => other.cookies.set(cookie));
    other.headers.set("Cache-Control", "private, no-store");
    return other;
  }

  const config = getSupabaseConfig();
  let isLoggedIn = false;
  if (config) {
    const supabase = createServerClient(config.url, config.key, {
      cookieOptions: getCookieOptions(request.headers),
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
          Object.entries(headers).forEach(([name, value]) => response.headers.set(name, value));
        },
      },
    });
    const { data, error } = await supabase.auth.getClaims();
    // Supabase can't be reached. Pages and API routes check the user again and show an error.
    if (error && isAuthRetryableFetchError(error)) return response;
    isLoggedIn = Boolean(data);
  }

  if (isLoggedIn) {
    const isForm = pathname === "/login" || pathname === "/signup";
    return isForm && request.method === "GET"
      ? withSession(NextResponse.redirect(new URL("/", request.url)))
      : response;
  }
  if (isPublic) return response;

  if (pathname.startsWith("/api/")) {
    return withSession(
      NextResponse.json(
        { error: { code: "unauthorized", message: "Log in to continue." } },
        { status: 401 },
      ),
    );
  }
  const login = new URL("/login", request.url);
  if (pathname !== "/") login.searchParams.set("next", pathname + search);
  return withSession(NextResponse.redirect(login));
}

export const config = {
  // Everything except Next.js files and images.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
