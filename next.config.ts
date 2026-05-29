import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Use absolute path for the workspace root to silence warnings
  outputFileTracingRoot: __dirname,
  experimental: {
    // @ts-ignore - this is sometimes needed for turbopack root silencing
    turbopack: {
      root: __dirname,
    },
    // Allows HMR to work when accessing via network IP
    allowedDevOrigins: ['10.22.4.18:3000', 'localhost:3000'],
  },
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "5000",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "via.placeholder.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "tse3.mm.bing.net",
      }
    ],
  },
};

export default nextConfig;
