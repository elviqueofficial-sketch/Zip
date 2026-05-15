/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow external images for placeholder/demo images
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'ui-avatars.com',
      }
    ],
  },
}

module.exports = nextConfig
