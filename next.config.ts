import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is generated at build time; nothing runs on a server per visit.
  poweredByHeader: false,
  // Pin the project root: a stray package-lock.json in a parent folder otherwise confuses Turbopack.
  turbopack: { root: __dirname },
};

export default nextConfig;
