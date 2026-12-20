import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is generated at build time; nothing runs on a server per visit.
  poweredByHeader: false,
};

export default nextConfig;
