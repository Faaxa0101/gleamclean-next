import type { NextConfig } from "next";

const IMMUTABLE = "public, max-age=31536000, immutable";

const nextConfig: NextConfig = {
  async headers() {
    return [
      // Static media assets are content-hashed by filename change — serve
      // them immutable so repeat visits don't revalidate ~50MB of files.
      {
        source: "/:file(.*\\.(?:mp4|webm|jpg|jpeg|png|webp|svg|woff2?|ico))",
        headers: [{ key: "Cache-Control", value: IMMUTABLE }],
      },
    ];
  },
};

export default nextConfig;
