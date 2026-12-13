import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  sassOptions: {
    loadPaths: [path.join(process.cwd(), "src/styles")],
    additionalData: `
      @use "variables" as *;
      @use "sizes" as *;
      @use "mixins" as *;
    `,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.wallpaperscraft.ru" },
    ],
    qualities: [100, 95, 90, 85, 80]
  },
};

export default nextConfig;
