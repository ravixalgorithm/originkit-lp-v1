import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // The builder runs `next dev --hostname 127.0.0.1` and shows it in an iframe; the iframe's own document requests
  // /_next/* and the HMR socket, so its origin (not the builder's localhost:5173 or file://) is the one to allow.
  allowedDevOrigins: ["127.0.0.1"],
};

export default nextConfig;
