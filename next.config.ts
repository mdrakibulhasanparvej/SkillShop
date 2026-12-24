import type { NextConfig } from "next";

// Browser calls `/api/*` on the Next.js origin; Next forwards it to the
// Express server's `/api/v1/*`. Keeping the API on the same origin means the
// session cookie stays first-party, so `sameSite=lax` works in production.
const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:5000";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${BACKEND_URL}/api/v1/:path*`,
      },
    ];
  },
};

export default nextConfig;
