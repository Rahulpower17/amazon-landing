import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images:{
    remotePatterns:[
      {
        protocol:"https",
        hostname:"images-eu.ssl-images-amazon.com"
      },
    ]

  }
};

export default nextConfig;
