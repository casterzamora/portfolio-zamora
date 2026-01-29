/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost'],
  },
  // Optimize for Vercel
  swcMinify: true,
};

module.exports = nextConfig;
