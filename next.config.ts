import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const longCache = [
  { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
];

const nextConfig: NextConfig = {
  // Frames and gallery stills never change once deployed, so cache them hard.
  // Skipped in dev so re-running the frames script always shows fresh frames.
  async headers() {
    if (!isProd) return [];
    return [
      { source: "/frames/:path*", headers: longCache },
      { source: "/gallery/:path*", headers: longCache },
    ];
  },
};

export default nextConfig;