import { describe, expect, it } from 'vitest';
import { isAiHostname } from './aiHost';

describe('isAiHostname', () => {
  it('matches the AI subdomain', () => {
    expect(isAiHostname('ai.mcwhorezone.com')).toBe(true);
    expect(isAiHostname('AI.mcwhorezone.com.')).toBe(true);
  });

  it('leaves the main site on the home page', () => {
    expect(isAiHostname('mcwhorezone.com')).toBe(false);
    expect(isAiHostname('www.mcwhorezone.com')).toBe(false);
    expect(isAiHostname('localhost')).toBe(false);
  });
});
