import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { dirname } from 'path';

// Ensure dist directory exists
try {
  mkdirSync('dist', { recursive: true });
} catch (err) {
  // Directory already exists
}

// Bundle the analytics initialization script
await build({
  entryPoints: ['analytics.js'],
  bundle: true,
  minify: true,
  format: 'iife',
  outfile: 'dist/analytics.min.js',
  platform: 'browser',
});

console.log('✓ Analytics bundle created at dist/analytics.min.js');
