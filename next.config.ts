import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 750, 828, 1080, 1200, 1512, 1920],
    imageSizes: [12, 16, 20, 24, 32, 40, 64, 80, 128, 164, 194, 216, 379],
    qualities: [75, 85],
    minimumCacheTTL: 2_592_000,
  },
};

export default nextConfig;
