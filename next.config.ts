import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/pridemotors",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
