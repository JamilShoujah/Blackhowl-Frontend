import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next's default widths with 2560 added. Without it a photo drawn just over 2048px wide (a
    // project card on a very dense screen) is sent the 3840px file, several times the bytes.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2560, 3840],
  },
};

export default nextConfig;
