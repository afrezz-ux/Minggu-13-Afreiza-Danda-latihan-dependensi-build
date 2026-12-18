"use strict";

// Satu checksum untuk seluruh isi node_modules (jalan di Windows maupun Linux).
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const PROJECT_ROOT = path.resolve(__dirname, "..");

function sha256(data) {
  return crypto.createHash("sha256").update(data).digest("hex");
}

function listFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return listFiles(fullPath);
    return entry.isFile() ? [fullPath] : [];
  });
}

/**
 * Calculates a stable checksum manifest for a project's installed dependencies.
 * @param {string} projectRoot
 * @returns {{ fileCount: number, checksum: string }}
 */
function createChecksumManifest(projectRoot = PROJECT_ROOT) {
  const dependenciesDirectory = path.join(projectRoot, "node_modules");
  const lines = listFiles(dependenciesDirectory)
    .map((filePath) => {
      const relativePath = path
        .relative(projectRoot, filePath)
        .split(path.sep)
        .join("/");
      return `${sha256(fs.readFileSync(filePath))}  ${relativePath}`;
    })
    .sort();

  return {
    fileCount: lines.length,
    checksum: sha256(lines.join("\n")),
  };
}

if (require.main === module) {
  const result = createChecksumManifest();
  console.log(
    `${result.fileCount} file, checksum gabungan: ${result.checksum}`,
  );
}

module.exports = { createChecksumManifest };
