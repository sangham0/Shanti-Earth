import type { NextConfig } from "next";

// shanti.earth is shared with the main Shanti Farms site, which lives on Zoho at
// www.shanti.earth. On the bare domain this app serves only its own pages and
// assets; every other path is sent on to the same path on www.
const BARE_DOMAIN = "^shanti\\.earth\\.?$";
const BARE_DOMAIN_OWN_PATHS =
  "perma-stay|brochure|images|favicon\\.ico|robots\\.txt|_next|_vercel|\\.well-known";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The page calls itself a perma-retreat, so that address should find it too
      { source: "/perma-retreat", destination: "/perma-stay", permanent: false },
      {
        source: `/:path((?!(?:${BARE_DOMAIN_OWN_PATHS})(?:/|\\.|$)).*)`,
        has: [{ type: "host", value: BARE_DOMAIN }],
        destination: "https://www.shanti.earth/:path",
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return [
      // /brochure serves the downloadable PDF; the HTML render lives at /brochure/print
      { source: "/brochure", destination: "/brochure.pdf" },
      // The landing page's public address on shanti.earth
      { source: "/perma-stay", destination: "/" },
    ];
  },
};

export default nextConfig;
