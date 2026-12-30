import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  images: {
    qualities: [60, 75],
    // 512 fits the wall's tiles on a phone.
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 512],
  },
};
export default config;
