#!/usr/bin/env node

declare const __APP_VERSION__: string;

import { Command } from 'commander';
import * as fs from 'fs';
import * as path from 'path';
import { runFetch } from './fetcher.ts';

const program = new Command();

program
  .name('modfetch')
  .description('Secure remote web page fetch bridge for LLM agent workflows')
  .version(__APP_VERSION__)
  .requiredOption('-u, --url <url>', 'Target URL to fetch')
  .option('-o, --output <path>', 'Write result JSON to a file')
  .option('--timeout <ms>', 'Request timeout in milliseconds', '20000')
  .option('--max-bytes <n>', 'Maximum response bytes to read', '2000000')
  .option('--max-chars <n>', 'Maximum output text length', '50000')
  .option('--max-redirects <n>', 'Maximum redirects to follow', '4')
  .option('--user-agent <value>', 'Custom user agent string')
  .option(
    '--allow-private-network',
    'Allow localhost/private-network targets (insecure, disabled by default)',
    false,
  )
  .action(async (options) => {
    try {
      const timeoutMs = parsePositiveInteger(options.timeout, '--timeout');
      const maxBytes = parsePositiveInteger(options.maxBytes, '--max-bytes');
      const maxChars = parsePositiveInteger(options.maxChars, '--max-chars');
      const maxRedirects = parseNonNegativeInteger(options.maxRedirects, '--max-redirects');

      const result = await runFetch({
        url: options.url,
        timeoutMs,
        maxBytes,
        maxChars,
        maxRedirects,
        userAgent: options.userAgent,
        allowPrivateNetwork: options.allowPrivateNetwork,
      });

      const output = JSON.stringify(result, null, 2);

      if (options.output) {
        const outputPath = path.resolve(options.output);
        fs.mkdirSync(path.dirname(outputPath), { recursive: true });
        fs.writeFileSync(outputPath, output, 'utf-8');
      }

      process.stdout.write(`${output}\n`);
    } catch (error) {
      process.stderr.write(`Error: ${error instanceof Error ? error.message : String(error)}\n`);
      process.exit(1);
    }
  });

program.parse();

function parsePositiveInteger(value: string, name: string): number {
  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new Error(`Invalid ${name}. Use a positive integer.`);
  }

  return parsed;
}

function parseNonNegativeInteger(value: string, name: string): number {
  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed) || parsed < 0) {
    throw new Error(`Invalid ${name}. Use a non-negative integer.`);
  }

  return parsed;
}
