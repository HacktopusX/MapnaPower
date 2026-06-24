import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const isDev = process.env.NODE_ENV === "development";

function isLocalHostname(url: string): boolean {
  try {
    const host = new URL(url).hostname;
    return host === "localhost" || host === "127.0.0.1" || host === "::1";
  } catch {
    return false;
  }
}

const payloadServerURL =
  process.env.NEXT_PUBLIC_PAYLOAD_URL ??
  process.env.NEXT_PUBLIC_PAYLOAD_ADMIN_URL ??
  "http://localhost:3001";

const siteURL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

// Next.js 16 rejects image optimization when DNS resolves to private IPs (SSRF guard).
// Enable for local dev/prod (localhost CMS, VPN-split DNS for placeholder hosts like picsum).
const allowLocalImageIPs =
  process.env.IMAGES_ALLOW_LOCAL_IP === "true" ||
  isDev ||
  isLocalHostname(payloadServerURL) ||
  isLocalHostname(siteURL);

const frameAncestors = isDev
  ? `'self' ${payloadServerURL} http://localhost:3001 http://127.0.0.1:3001`
  : `'self' ${payloadServerURL}`;

const cspHeader = {
  key: "Content-Security-Policy",
  value: `frame-ancestors ${frameAncestors}`,
};

const nextConfig: NextConfig = {
  cacheComponents: true,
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
        source: "/_next/static/:path*",
        headers: [
          cspHeader,
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/api/draft/:path*",
        headers: [
          cspHeader,
          {
            key: "Cache-Control",
            value: "no-store, no-cache, must-revalidate",
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          cspHeader,
          {
            key: "Cache-Control",
            value: isDev
              ? "no-store"
              : "public, s-maxage=60, stale-while-revalidate=300",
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
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "3001",
        pathname: "/api/media/file/**",
      },
    ],
    dangerouslyAllowLocalIP: allowLocalImageIPs,
    unoptimized: isDev,
  },
};

export default withNextIntl(nextConfig);
