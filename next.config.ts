import type { NextConfig } from "next";

const config: NextConfig = {
  allowedDevOrigins: ["192.168.1.10"], // замените на свой адрес
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
};
export default config;