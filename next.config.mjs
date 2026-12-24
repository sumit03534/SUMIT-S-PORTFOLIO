/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",                  // creates the static "out" folder
  images: { unoptimized: true },     // needed for next/image in a static export

  allowedDevOrigins: ["192.168.1.35"],
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;