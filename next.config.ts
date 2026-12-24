import type { NextConfig } from "next";

// Cloudflare names the commit it builds, so the live site can say which one it runs.
const nextConfig: NextConfig = {
  env: { RELEASE: process.env.WORKERS_CI_COMMIT_SHA ?? "local" },
};

export default nextConfig;
