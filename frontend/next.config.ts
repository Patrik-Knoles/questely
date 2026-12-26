import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // geoip-lite reads its data files via `fs` + `__dirname` — bundling it
  // breaks that path resolution (see src/lib/geo.ts). Keep it external so
  // it's loaded via native require() instead.
  serverExternalPackages: ["geoip-lite"],
  // Browser calls to /api/* (e.g. the booking pop-up) go to Django, so the
  // client never needs Django's address. Trailing slash added because Django
  // routes end in "/" and won't redirect a POST.
  async rewrites() {
    const api = process.env.API_BASE_URL ?? "http://127.0.0.1:8000";
    return [{ source: "/api/:path*", destination: `${api}/api/:path*/` }];
  },
};

export default nextConfig;
