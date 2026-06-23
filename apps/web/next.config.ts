import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const payloadServerURL =
  process.env.NEXT_PUBLIC_PAYLOAD_URL ??
  process.env.NEXT_PUBLIC_PAYLOAD_ADMIN_URL ??
  "http://localhost:3001";

const frameAncestors = isDev
  ? `'self' ${payloadServerURL} http://localhost:3001 http://127.0.0.1:3001`
  : `'self' ${payloadServerURL}`;

const nextConfig: NextConfig = {
  transpilePackages: ["@mapna/ui"],
  webpack: (config) => {
    config.resolve.extensionAlias = {
      ".js": [".ts", ".tsx", ".js", ".jsx"],
      ".mjs": [".mts", ".mjs"],
    };
    return config;
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: `frame-ancestors ${frameAncestors}`,
          },
          {
            key: "Cache-Control",
            value: "no-store, no-cache, must-revalidate",
          },
        ],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "3001",
        pathname: "/api/media/file/**",
      },
    ],
    unoptimized: isDev,
  },
};

export default nextConfig;
