import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Both load data files at runtime and break when bundled (fontkit's unicode-properties read a data file by URL).
  serverExternalPackages: ['@electric-sql/pglite', 'fontkit'],
  // The plate route reads content and font files at runtime to build its database;
  // make sure a serverless bundle ships them.
  outputFileTracingIncludes: { '/typefaces/[slug]': ['./content/**/*', './public/fonts/**/*'] },
};
export default nextConfig;
