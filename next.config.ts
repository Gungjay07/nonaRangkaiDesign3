import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  images: { qualities: [75, 85] },
  turbopack: {
    // A package-lock.json exists in the home directory; pin the root to this project.
    root: path.resolve(process.cwd()),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
