import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Everything in public/images is already sized and compressed.
  images: { unoptimized: true },
};

export default nextConfig;
