/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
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
