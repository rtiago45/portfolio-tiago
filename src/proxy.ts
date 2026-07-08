import { NextResponse, type NextRequest } from "next/server";

// Kept self-contained: proxy runs before the app and shouldn't rely on shared modules.
const locales = ["pt", "en"];
const defaultLocale = "pt";

function pickLocale(request: NextRequest): string {
  const cookie = request.cookies.get("locale")?.value;
  if (cookie && locales.includes(cookie)) return cookie;

  const acceptLanguage = request.headers.get("accept-language") ?? "";
  if (/\bpt\b|pt-/i.test(acceptLanguage)) return "pt";
  if (/\ben\b|en-/i.test(acceptLanguage)) return "en";
  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );
  if (hasLocale) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${pickLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Everything except Next internals and files with an extension (favicon, images…)
  matcher: ["/((?!_next|.*\\..*).*)"],
};
