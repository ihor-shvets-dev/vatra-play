import nextJest from 'next/jest.js';

// next/jest reuses the app's SWC setup, path aliases and next.config.ts,
// so tests compile the same way the app does.
const createJestConfig = nextJest({ dir: import.meta.dirname });

/** @type {import('jest').Config} */
const config = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
};

// next/jest loads next.config.ts asynchronously, so it returns a config factory.
export default createJestConfig(config);
