import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
   images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.vetstreet.com",
      },
      {
        protocol: "https",
        hostname: "images2.alphacoders.com"
      }
      
    ],
  },
}

export default nextConfig
