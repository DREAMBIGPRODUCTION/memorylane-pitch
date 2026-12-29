import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { GATE_COOKIE, gateToken, tokensMatch } from "@/lib/gate";

function isGated(pathname: string): boolean {
  if (pathname === "/unlock" || pathname.startsWith("/unlock/")) return false;
  if (pathname === "/") return true;
  if (pathname.startsWith("/plan")) return true;
  if (pathname.startsWith("/events")) return true;
  if (pathname.startsWith("/agreement")) return true;
  if (pathname.startsWith("/sheets")) return true;
  return pathname.toLowerCase().endsWith(".pdf");
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const pdf = pathname.toLowerCase().endsWith(".pdf");
  if (!isGated(pathname)) {
    const open = NextResponse.next();
    if (pdf) open.headers.set("X-Robots-Tag", "noindex, nofollow");
    return open;
  }

  const expected = await gateToken();
  const got = request.cookies.get(GATE_COOKIE)?.value ?? "";
  if (!tokensMatch(got, expected)) {
    const url = request.nextUrl.clone();
    url.pathname = "/unlock";
    url.search = "";
    url.searchParams.set("next", pathname + search);
    return NextResponse.redirect(url);
  }

  const response = NextResponse.next();
  if (pdf) response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
