import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Both load data files at runtime and break when bundled (fontkit's unicode-properties read a data file by URL).
  serverExternalPackages: ['@electric-sql/pglite', 'fontkit'],
  // The plate route reads content and font files at runtime to build its database;
  // make sure a serverless bundle ships them.
  outputFileTracingIncludes: { '/typefaces/[slug]': ['./content/**/*', './public/fonts/**/*'] },
  // Font files are large and rarely change. Cache them for a week, then revalidate in the background,
  // so moving between pages does not re-check every font.
  // Retired or alias URLs.
  async redirects() {
    return [
      { source: '/stories', destination: '/fieldnotes', permanent: true },
      { source: '/stories/:slug*', destination: '/fieldnotes', permanent: true },
      // Fieldnotes is one archive now; there are no separate issue pages.
      { source: '/fieldnotes/archive', destination: '/fieldnotes', permanent: true },
      // Explore is the homepage.
      { source: '/explore', destination: '/', permanent: true },
    ];
  },
  async headers() {
    return [{ source: '/fonts/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }] }];
  },
};
export default nextConfig;
