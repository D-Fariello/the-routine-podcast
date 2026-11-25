// CLOUDFLARE_EXPORT=1 (set by scripts/build-cloudflare.sh) produces a fully
// static export in ./out for Cloudflare Pages. Without it, the build is the
// regular Next.js server build used on Netlify.
const isCloudflareExport = process.env.CLOUDFLARE_EXPORT === '1';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  ...(isCloudflareExport && { output: 'export' }),
  images: {
    // A static export has no image-optimization server.
    unoptimized: isCloudflareExport,
    remotePatterns: [
      { protocol: 'https', hostname: 'i.ytimg.com' },
      { protocol: 'https', hostname: 'i1.ytimg.com' },
      { protocol: 'https', hostname: 'i2.ytimg.com' },
      { protocol: 'https', hostname: 'i3.ytimg.com' },
      { protocol: 'https', hostname: 'i4.ytimg.com' },
      { protocol: 'https', hostname: 'yt3.ggpht.com' }
    ]
  }
};

export default nextConfig;
