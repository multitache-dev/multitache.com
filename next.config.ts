import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Les deux points d’entrée de Keystatic (.ts) écrivent sur le disque local.
  pageExtensions: process.env.NODE_ENV === "development" ? ["tsx", "ts"] : ["tsx"],
};

export default nextConfig;
