import type { NextConfig } from "next";

const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }];

const nextConfig: NextConfig = {
  // A stray lockfile in the home folder confuses workspace-root detection.
  turbopack: { root: process.cwd() },
  // Per-company pages and CVs are private links. PDFs can't carry a robots
  // meta tag, so the header covers them too.
  async headers() {
    return [
      { source: "/for/:path*", headers: noindex },
      { source: "/cv/:path*", headers: noindex },
    ];
  },
};

export default nextConfig;
