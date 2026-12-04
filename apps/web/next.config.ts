import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // @vatra/shared ships TypeScript source, so Next must compile it.
  transpilePackages: ['@vatra/shared'],
};

export default nextConfig;
