import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const PUBLIC_UNPREFIXED_PREFIXES = [
  "/about",
  "/services",
  "/battery-solutions",
  "/coverage",
  "/how-it-works",
  "/contact",
  "/request-assistance",
];

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const isAdminRoute = pathname.startsWith("/admin");
  const isAdminLogin = pathname === "/admin/login";
  const isApiRoute = pathname.startsWith("/api");
  const isSeoMetaFile =
    pathname === "/sitemap.xml" || pathname === "/robots.txt";

  // Redirect root "/" or legacy unprefixed public routes to /en (default locale)
  if (
    !isAdminRoute &&
    !isApiRoute &&
    !isSeoMetaFile &&
    !pathname.startsWith("/en") &&
    !pathname.startsWith("/ar")
  ) {
    const isRoot = pathname === "/";
    const isLegacyPublic = PUBLIC_UNPREFIXED_PREFIXES.some((p) =>
      pathname.startsWith(p)
    );
    if (isRoot || isLegacyPublic) {
      const target = isRoot ? `/en${search}` : `/en${pathname}${search}`;
      return NextResponse.redirect(new URL(target, request.url));
    }
  }

  const locale =
    pathname === "/ar" || pathname.startsWith("/ar/") ? "ar" : "en";

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-locale", locale);

  let response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  if (isAdminRoute) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    if (isAdminRoute && !isAdminLogin) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
    return response;
  }

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(
        cookiesToSet: {
          name: string;
          value: string;
          options?: Record<string, unknown>;
        }[]
      ) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        response = NextResponse.next({
          request: {
            headers: requestHeaders,
          },
        });
        if (isAdminRoute) {
          response.headers.set("X-Robots-Tag", "noindex, nofollow");
        }
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options)
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (isAdminRoute && !isAdminLogin && !user) {
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isAdminLogin && user) {
    return NextResponse.redirect(new URL("/admin/dashboard", request.url));
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
