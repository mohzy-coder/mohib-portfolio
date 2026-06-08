import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow optimizing local images served from /public (Next 16 locks these
    // down by default). Covers the certificate + photography folders.
    localPatterns: [{ pathname: "/**", search: "" }],
  },
};

export default nextConfig;
