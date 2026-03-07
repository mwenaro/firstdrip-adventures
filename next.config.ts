import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    redirects: async () => [
      { source: "/landing-page", destination: "/", permanent: false },
      { source: "/landing-page-3", destination: "/", permanent: false },
    ],
    images: {
      remotePatterns: [
        {
          protocol: 'https',
          hostname: '**',
        },
        {
            protocol: 'http',
            hostname: '**',
          },
      ],
    },
  };

export default nextConfig;
