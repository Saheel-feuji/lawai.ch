import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export → deploy the `out/` folder to any web host (no Node server needed).
  output: "export",
  // /kurse → /kurse/index.html, which works on every Apache/nginx host without rewrites.
  trailingSlash: true,
  images: {
    // A static export has no image optimizer: scripts/optimize-images.mjs builds WebP
    // versions of every photo at these widths, and the custom loader picks the right one.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: [640, 828, 1080, 1440, 1920, 2400],
    imageSizes: [160, 320, 480],
    qualities: [75],
  },
};

export default nextConfig;
