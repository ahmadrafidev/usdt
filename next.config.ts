import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev server advertises this loopback alias as the network host.
  allowedDevOrigins: ["127.0.2.2"],
  cacheComponents: true,
  partialPrefetching: true,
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
