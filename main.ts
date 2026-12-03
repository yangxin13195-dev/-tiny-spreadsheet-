import { brotliDecompressSync } from 'node:zlib';
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const body = brotliDecompressSync(readFileSync(new URL('./eval.br', import.meta.url)));
// eval.br is the formula engine (brotli). Node runs it with the standard library only.
new Function('mkdirSync', 'readdirSync', 'readFileSync', 'writeFileSync', 'join', body.toString())(
  mkdirSync, readdirSync, readFileSync, writeFileSync, join,
);
