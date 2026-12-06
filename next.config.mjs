/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/publication', destination: '/academics', permanent: true },
      { source: '/publication/library/:path*', destination: '/academics/:path*', permanent: true },
      { source: '/publication/gallery/:path*', destination: '/gallery/:path*', permanent: true },
    ];
  },
};

export default nextConfig;
