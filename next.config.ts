import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Let phones reach the dev server through a tunnel or the local network (otherwise its JS is blocked).
  allowedDevOrigins: ["*.ngrok-free.app", "*.trycloudflare.com", "192.168.100.111"],
  images: { qualities: [75, 85] },
  // The contact page became the header drawer; send old links home instead of to a 404.
  async redirects() {
    return [
      { source: "/kontak", destination: "/", permanent: true },
      { source: "/wishlist", destination: "/catalog", permanent: false },
      // Old Indonesian paths from earlier previews.
      { source: "/katalog", destination: "/catalog", permanent: true },
      { source: "/katalog/:slug", destination: "/catalog/:slug", permanent: true },
      { source: "/tentang-kami", destination: "/about", permanent: true },
    ];
  },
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
