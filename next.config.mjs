// Fully static export (./out) served by Cloudflare Pages. The only dynamic
// endpoint, /api/episodes, is a Pages Function (functions/api/episodes.ts).
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    // A static export has no image-optimization server.
    unoptimized: true
  }
};

export default nextConfig;
