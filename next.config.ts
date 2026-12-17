import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // Run the Tailwind loader in worker threads instead of child processes:
    // the Hostinger build sandbox refuses the loopback sockets that child
    // processes need (decision log D-064).
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  cacheComponents: true,
  partialPrefetching: true,
  // The canonical origin has no "www" (src/config/site.ts, decision log D-061).
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.ribaltransport.nl" }],
        destination: "https://ribaltransport.nl/:path*",
        permanent: true,
      },
    ];
  },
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
