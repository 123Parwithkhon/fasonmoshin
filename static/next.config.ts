import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH,
  images: { loader: "custom", loaderFile: "./lib/image-loader.ts" },
};
export default config;