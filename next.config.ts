import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com" ,
      },
      {
        protocol:"https",
        hostname: "vtowcif2tiaxfvkj.public.blob.vercel-storage.com",
      }
    ]
  }
};

export default nextConfig;
