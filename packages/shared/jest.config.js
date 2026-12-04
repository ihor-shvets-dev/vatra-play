/**
 * Game rules are plain TypeScript, so tests run in Node and SWC strips the
 * types (the same compiler Next.js uses, so both packages transpile alike).
 *
 * @type {import('jest').Config}
 */
const config = {
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  transform: {
    '^.+\\.ts$': ['@swc/jest'],
  },
};

export default config;
