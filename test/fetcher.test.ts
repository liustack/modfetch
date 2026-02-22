import { describe, expect, it } from 'vitest';
import {
  extractVisibleTextFromHtml,
  isBlockedHostname,
  isPrivateIpAddress,
  normalizeFetchUrl,
  runFetch,
} from '../src/fetcher.ts';

describe('normalizeFetchUrl', () => {
  it('accepts https URL', () => {
    const url = normalizeFetchUrl('https://example.com/path?q=1');
    expect(url.toString()).toBe('https://example.com/path?q=1');
  });

  it('rejects empty URL', () => {
    expect(() => normalizeFetchUrl('   ')).toThrow('Fetch URL is required');
  });

  it('rejects non-http protocols', () => {
    expect(() => normalizeFetchUrl('file:///etc/passwd')).toThrow('Only http/https URLs are supported');
  });

  it('rejects URL credentials', () => {
    expect(() => normalizeFetchUrl('https://user:pass@example.com')).toThrow(
      'URL with embedded credentials is not allowed',
    );
  });
});

describe('isPrivateIpAddress', () => {
  it('blocks private and loopback addresses', () => {
    expect(isPrivateIpAddress('127.0.0.1')).toBe(true);
    expect(isPrivateIpAddress('10.0.0.2')).toBe(true);
    expect(isPrivateIpAddress('169.254.169.254')).toBe(true);
    expect(isPrivateIpAddress('::1')).toBe(true);
    expect(isPrivateIpAddress('fc00::1')).toBe(true);
  });

  it('allows public addresses', () => {
    expect(isPrivateIpAddress('8.8.8.8')).toBe(false);
    expect(isPrivateIpAddress('1.1.1.1')).toBe(false);
    expect(isPrivateIpAddress('2606:4700:4700::1111')).toBe(false);
  });
});

describe('isBlockedHostname', () => {
  it('blocks localhost and metadata hosts', () => {
    expect(isBlockedHostname('localhost')).toBe(true);
    expect(isBlockedHostname('metadata.amazonaws.com')).toBe(true);
    expect(isBlockedHostname('metadata.google.internal')).toBe(true);
  });

  it('allows normal public hosts', () => {
    expect(isBlockedHostname('example.com')).toBe(false);
  });
});

describe('extractVisibleTextFromHtml', () => {
  it('extracts title and visible text while dropping script/style', () => {
    const result = extractVisibleTextFromHtml(`
      <html>
        <head>
          <title>Hello &amp; World</title>
          <style>.x { color: red; }</style>
        </head>
        <body>
          <h1>Headline</h1>
          <p>Paragraph <b>text</b>.</p>
          <script>console.log('secret')</script>
        </body>
      </html>
    `);

    expect(result.title).toBe('Hello & World');
    expect(result.text).toContain('Headline');
    expect(result.text).toContain('Paragraph text.');
    expect(result.text).not.toContain('secret');
  });
});

describe('runFetch', () => {
  it('validates empty URL', async () => {
    await expect(
      runFetch({
        url: '   ',
      }),
    ).rejects.toThrow('Fetch URL is required');
  });
});
