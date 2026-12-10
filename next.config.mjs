/** @type {import('next').NextConfig} */
const longCache = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];

const nextConfig = {
  // Images are pre-sized WebP files in /public/img: no on-demand transformations on Vercel.
  images: { unoptimized: true },
  // Static media never changes in place (a changed file gets a new name), so browsers and the CDN keep it for a year.
  async headers() {
    return [
      { source: '/img/:path*', headers: longCache },
      { source: '/video/:path*', headers: longCache },
      { source: '/docs/:path*', headers: longCache },
      { source: '/favicon.png', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] },
    ];
  },
};
export default nextConfig;
