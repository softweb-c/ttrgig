/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "utfs.io" },     // UploadThing
      { protocol: "https", hostname: "**.r2.dev" },   // Cloudflare R2 (dev)
    ],
  },
};

export default nextConfig;