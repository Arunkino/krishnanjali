import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/academy/about",
        destination: "/academy#legacy",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
