import type { NextConfig } from "next";

// BASE_PATH is set for the GitHub Pages staging build (served under /bth-global).
const basePath = process.env.BASE_PATH || "";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_STAGING: process.env.STAGING || "",
  },
};

export default config;
