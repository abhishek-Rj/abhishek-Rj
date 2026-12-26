import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Everything in public/images is already sized and compressed.
  images: { unoptimized: true },
  redirects: async () => [
    // Version 1 had a page for this.
    { source: "/experience", destination: "/about", permanent: true },
  ],
};

export default nextConfig;
