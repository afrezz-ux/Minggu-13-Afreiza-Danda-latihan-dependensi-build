'use strict';

// Satu checksum untuk seluruh isi node_modules (jalan di Windows maupun Linux).
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const sha = (data) => crypto.createHash('sha256').update(data).digest('hex');

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return entry.isFile() ? [full] : [];
  });
}

const lines = walk('node_modules')
  .map((file) => `${sha(fs.readFileSync(file))}  ${file.split(path.sep).join('/')}`)
  .sort();

console.log(`${lines.length} file, checksum gabungan: ${sha(lines.join('\n'))}`);
