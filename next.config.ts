import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Round 1 Aethermind Compliance:
  // Pure static frontend export with zero server runtime, API routes, or backend DB calls.
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
