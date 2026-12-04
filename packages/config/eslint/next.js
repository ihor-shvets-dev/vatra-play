import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import { createBaseConfig } from './base.js';

/**
 * Base rules plus Next.js, React, hooks and accessibility rules.
 *
 * @param {string} tsconfigRootDir
 */
export function createNextConfig(tsconfigRootDir) {
  return [...nextCoreWebVitals, ...createBaseConfig(tsconfigRootDir)];
}
