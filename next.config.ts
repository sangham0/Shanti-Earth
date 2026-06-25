import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      // /brochure serves the downloadable PDF; the HTML render lives at /brochure/print
      { source: "/brochure", destination: "/brochure.pdf" },
    ];
  },
};

export default nextConfig;
