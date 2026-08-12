import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["marzipano"],
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        ...(config.watchOptions ?? {}),
        ignored: ["**/node_modules/**", "**/.git/**", "**/.next/**", "**/.npm-cache/**"],
        aggregateTimeout: 300,
      };
    }
    return config;
  },
  async rewrites() {
    return [
      { source: "/faq.html", destination: "/faq" },
      { source: "/privacy-policy.html", destination: "/privacy-policy" },
      { source: "/terms.html", destination: "/terms" },
      { source: "/refund-policy.html", destination: "/refund-policy" },
    ];
  },
};

export default nextConfig;
