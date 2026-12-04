import { describe, expect, it } from '@jest/globals';
import { DEFAULT_LOCALE, SUPPORTED_LOCALES } from './locales';

describe('locales', () => {
  it('puts Ukrainian first', () => {
    expect(SUPPORTED_LOCALES[0]).toBe('uk');
  });

  it('uses a supported locale as the default', () => {
    expect(SUPPORTED_LOCALES).toContain(DEFAULT_LOCALE);
  });
});
