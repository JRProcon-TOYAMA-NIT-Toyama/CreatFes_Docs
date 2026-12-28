import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // 教室のQRコードは「/?here=場所ID」。開いたらマップに現在地を出す
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "query", key: "here", value: "(?<here>.*)" }],
        destination: "/map?here=:here",
        permanent: false,
      },
    ];
  },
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
