import { NextResponse, type NextRequest } from "next/server";

const locales = ["en", "kh"] as const;
type Locale = (typeof locales)[number];
const defaultLocale: Locale = "en";

function pickLocale(acceptLanguageHeader: string | null): Locale {
  if (!acceptLanguageHeader) return defaultLocale;

  const parts = acceptLanguageHeader
    .split(",")
    .map((part) => part.split(";")[0]?.trim().toLowerCase())
    .filter(Boolean);

  for (const tag of parts) {
    if (tag === "km" || tag.startsWith("km-")) return "kh";
    if (tag === "kh" || tag.startsWith("kh-")) return "kh";
    if (tag === "en" || tag.startsWith("en-")) return "en";
  }

  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const pathnameHasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );

  if (pathnameHasLocale) return;

  const locale = pickLocale(request.headers.get("accept-language"));
  request.nextUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
