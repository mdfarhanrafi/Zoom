import type { NextConfig } from "next";

const nextConfig: NextConfig = {
 
  eslint: {
    ignoreDuringBuilds: true,
  }, 
 
  /* config options here */
    images: {
    domains: ['img.clerk.com'],
  },
};

export default nextConfig;
