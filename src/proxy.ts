import { NextResponse } from "next/server";

// The domain carries thousands of spam URLs from a hack on the old WordPress site
// (paths like /ajax/productstorestocklist/ and /kaden/mtalk/). Googlebot still crawls them.
// Answering 410 Gone instead of 404 tells it they are removed for good, so it stops sooner.
//
// The proxy only runs for paths outside the site (see the matcher), so real pages stay static
// and never invoke it. Old WordPress URLs that have a new home are redirected in next.config.ts
// before this runs.
export function proxy() {
  return new NextResponse(
    "<!doctype html><title>410 Gone</title><h1>Gone</h1><p>This page no longer exists. <a href=\"/\">Go to MAT Energy</a>.</p>",
    {
      status: 410,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "X-Robots-Tag": "noindex",
        "Cache-Control": "public, max-age=86400",
      },
    },
  );
}

export const config = {
  // Everything except the home page, the site's own sections and its files.
  matcher: [
    "/((?!_next/|_vercel/|api/|about|blog|contact|faqs|get-a-quote|partners|privacy-policy|projects|services|solar-calculator|solar-systems|images/|videos/|sitemap\\.xml|sitemap\\.xsl|robots\\.txt|manifest\\.webmanifest|icon\\.png|apple-icon\\.png|favicon\\.ico|google12349372b5968f8b\\.html|indexnow-key\\.txt).+)",
  ],
};
