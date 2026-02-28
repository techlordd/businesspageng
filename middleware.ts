import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

/**
 * Custom domain routing:
 * - Requests coming from a non-base host are rewritten to /_domain/[host]
 * - That page then loads the business by customDomain
 */
function isBaseDomain(hostname: string) {
  const base = (process.env.BASE_DOMAINS || "businesspage.ng,www.businesspage.ng,localhost")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

  const h = hostname.toLowerCase();
  return base.includes(h) || base.some((d) => d.startsWith("*.") && h.endsWith(d.slice(1)));
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Ignore Next internals and static
  if (pathname.startsWith("/_next") || pathname.startsWith("/api") || pathname.startsWith("/favicon") || pathname.startsWith("/robots")) {
    return NextResponse.next();
  }

  // Custom domain rewrite
  const host = (req.headers.get("host") || "").split(":")[0]; // strip port
  if (host && !isBaseDomain(host)) {
    const url = req.nextUrl.clone();
    url.pathname = `/_domain/${host}`;
    return NextResponse.rewrite(url);
  }

  // Auth / role protection
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

  const isAuthPage = pathname.startsWith("/auth");
  const isDashboard = pathname.startsWith("/dashboard");
  const isAdmin = pathname.startsWith("/admin");

  if (!token && (isDashboard || isAdmin)) {
    return NextResponse.redirect(new URL("/auth/login", req.url));
  }

  if (token && isAuthPage) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  if (token && isAdmin && token.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"]
};
