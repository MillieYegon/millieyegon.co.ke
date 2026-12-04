import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  async redirects() {
    return [
      {
        source: "/case-studies/regression-60-to-20-minutes",
        destination: "/case-studies/faster-regression-with-test-isolation",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
