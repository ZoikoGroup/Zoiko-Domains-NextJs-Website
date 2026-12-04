import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // The About page moved from /about-zoiko-domains to /about-us.
      { source: "/about-zoiko-domains", destination: "/about-us", permanent: true },
      { source: "/domain-name-ideas", destination: "/name-ideas", permanent: true },
      { source: "/bulk-domain-search", destination: "/bulk-search", permanent: true },
      { source: "/domain-lookup", destination: "/lookup", permanent: true },
    ];
  },
};

export default nextConfig;
