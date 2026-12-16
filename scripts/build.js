'use strict';

// Build deterministik: bersihkan dist/, salin source, catat SHA-256.
const fs = require('node:fs');
const crypto = require('node:crypto');

fs.rmSync('dist', { recursive: true, force: true });
fs.mkdirSync('dist');
fs.copyFileSync('index.js', 'dist/index.js');

const hash = crypto.createHash('sha256').update(fs.readFileSync('dist/index.js')).digest('hex');
fs.writeFileSync('dist/SHA256SUMS', `${hash}  index.js\n`);
console.log(`Build selesai: ${hash}`);
