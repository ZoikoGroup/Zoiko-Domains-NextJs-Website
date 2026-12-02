import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // The About page moved from /about-zoiko-domains to /about-us.
      { source: "/about-zoiko-domains", destination: "/about-us", permanent: true },
    ];
  },
};

export default nextConfig;
