
import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, isLocale, stripLocale } from "@/i18n/config";

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const prefix = pathname.match(/^\/(en|ru)(?=\/|$)/)?.[1];

  if (prefix) {
    // Keep enabled non-default locales accessible when Russian is restored.
    if (isLocale(prefix) && prefix !== DEFAULT_LOCALE) {
      return NextResponse.next();
    }

    // Use a temporary redirect so disabling Russian remains reversible.
    return NextResponse.redirect(
      new URL(`${stripLocale(pathname)}${search}`, request.url),
      307
    );
  }

  // Internally serve English pages without exposing /en in the URL.
  const targetPath = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`;

  return NextResponse.rewrite(
    new URL(`${targetPath}${search}`, request.url)
  );
}

export const config = {
  matcher: [
    "/((?!_next|api|images|models|favicon.ico|icon|apple-icon|manifest.webmanifest|robots.txt|sitemap.xml|og.jpg|.*\\..*).*)",
  ],
};
