import type { NextConfig } from "next";

// PAGES_BUILD=1 makes the static site for Cloudflare Pages: only .tsx pages, no API routes.
// The VPS runs the normal build, which serves the radio routes.
const pagesBuild = process.env.PAGES_BUILD === "1";

const nextConfig: NextConfig = {
  ...(pagesBuild
    ? { output: "export", pageExtensions: ["tsx"] }
    : {
        cacheComponents: true,
        partialPrefetching: true,
        async headers() {
          return [{ source: "/api/:path*", headers: [{ key: "Access-Control-Allow-Origin", value: "*" }] }];
        },
      }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
