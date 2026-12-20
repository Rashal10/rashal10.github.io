import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  turbopack: { root: process.cwd() },
  trailingSlash: true,
  images: { unoptimized: true },
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
