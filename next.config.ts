import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.aph.gov.au',
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
      },
      {
        protocol: 'https',
        hostname: 'thumb.wikimedia.org',
      },
    ],
  },
  async redirects() {
    return [
      { source: '/leaders', destination: '/reps', permanent: false },
      { source: '/decisions', destination: '/parliament', permanent: false },
      { source: '/predictions', destination: '/markets', permanent: false },
      { source: '/simulator', destination: '/', permanent: false },
      { source: '/leaderboard', destination: '/', permanent: false },
      { source: '/impact', destination: '/', permanent: false },
      { source: '/feed', destination: '/', permanent: false },
    ]
  },
};

export default nextConfig;
