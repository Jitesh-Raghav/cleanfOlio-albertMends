/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async headers() {
    return [
      {
        // Files in /public aren't content-hashed, so cache for a week rather
        // than forever; repeat visits then skip revalidating every video/image.
        source: "/:file(.+\\.(?:mp4|webm|png|PNG|jpg|jpeg|webp|svg|ico|wav))",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/blog/hello-world",
        destination: "/blog/cap-theorem",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
