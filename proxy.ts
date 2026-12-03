import { NextResponse, type NextRequest } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { isPublicPath, updateSupabaseSession } from "@/lib/supabase/middleware";

const authPaths = ["/login", "/register", "/forgot-password"];
const staffPrefixes = ["/dashboard/admin", "/dashboard/teacher"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isPublicPath(pathname)) return NextResponse.next({ request });

  const { response, user } = await updateSupabaseSession(request);

  // Demo mode: keep Phase 1 behavior (no hard blocking).
  if (!isSupabaseConfigured) return response;

  const isAuthPath = authPaths.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  const isDashboard = pathname === "/dashboard" || pathname.startsWith("/dashboard/");

  if (!user && isDashboard) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  if (user && isAuthPath) {
    const next = request.nextUrl.searchParams.get("next");
    const url = request.nextUrl.clone();
    url.pathname = next && next.startsWith("/") ? next : "/dashboard";
    url.search = "";
    return NextResponse.redirect(url);
  }

  // Role-based staff routing (basic). Full role lookup happens server-side in pages/layouts.
  if (user && staffPrefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    const role = (user.app_metadata?.role || user.user_metadata?.role || "student") as string;
    if (role !== "admin" && role !== "teacher") {
      const url = request.nextUrl.clone();
      url.pathname = "/dashboard";
      url.search = "";
      return NextResponse.redirect(url);
    }
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};

