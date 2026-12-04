import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Match the source site's WordPress URLs (/about-us/).
  trailingSlash: true,
};

export default nextConfig;
