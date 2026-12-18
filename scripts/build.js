"use strict";

const fs = require("node:fs");
const crypto = require("node:crypto");
const path = require("node:path");

const PROJECT_ROOT = path.resolve(__dirname, "..");

/**
 * Builds the application artifact and its SHA-256 manifest.
 * @param {string} projectRoot
 * @returns {string} SHA-256 digest of the copied entry point.
 */
function buildProject(projectRoot = PROJECT_ROOT) {
  const outputDirectory = path.join(projectRoot, "dist");
  const sourceFile = path.join(projectRoot, "index.js");
  const outputFile = path.join(outputDirectory, "index.js");

  fs.rmSync(outputDirectory, { recursive: true, force: true });
  fs.mkdirSync(outputDirectory, { recursive: true });
  fs.copyFileSync(sourceFile, outputFile);

  const hash = crypto
    .createHash("sha256")
    .update(fs.readFileSync(outputFile))
    .digest("hex");
  fs.writeFileSync(
    path.join(outputDirectory, "SHA256SUMS"),
    `${hash}  index.js\n`,
  );
  return hash;
}

if (require.main === module) {
  console.log(`Build selesai: ${buildProject()}`);
}

module.exports = { buildProject };
