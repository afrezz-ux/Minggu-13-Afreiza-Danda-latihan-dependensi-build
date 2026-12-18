"use strict";

const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const { buildProject } = require("../scripts/build");
const { createChecksumManifest } = require("../scripts/checksum");

test("buildProject writes the entry point and matching checksum", () => {
  const projectRoot = fs.mkdtempSync(path.join(os.tmpdir(), "latihan-build-"));
  try {
    const source = 'module.exports = "test";\n';
    fs.writeFileSync(path.join(projectRoot, "index.js"), source);

    const digest = buildProject(projectRoot);
    const output = fs.readFileSync(
      path.join(projectRoot, "dist", "index.js"),
      "utf8",
    );
    const manifest = fs.readFileSync(
      path.join(projectRoot, "dist", "SHA256SUMS"),
      "utf8",
    );
    const expectedDigest = crypto
      .createHash("sha256")
      .update(source)
      .digest("hex");

    assert.equal(output, source);
    assert.equal(digest, expectedDigest);
    assert.equal(manifest, `${expectedDigest}  index.js\n`);
  } finally {
    fs.rmSync(projectRoot, { recursive: true, force: true });
  }
});

test("createChecksumManifest returns a stable checksum for nested dependency files", () => {
  const projectRoot = fs.mkdtempSync(
    path.join(os.tmpdir(), "latihan-checksum-"),
  );
  try {
    const dependencyRoot = path.join(projectRoot, "node_modules");
    fs.mkdirSync(path.join(dependencyRoot, "sample-package", "nested"), {
      recursive: true,
    });
    fs.writeFileSync(
      path.join(dependencyRoot, "sample-package", "nested", "second.js"),
      "second",
    );
    fs.writeFileSync(
      path.join(dependencyRoot, "sample-package", "first.js"),
      "first",
    );

    const firstResult = createChecksumManifest(projectRoot);
    const secondResult = createChecksumManifest(projectRoot);
    const expectedLines = [
      `${crypto.createHash("sha256").update("first").digest("hex")}  node_modules/sample-package/first.js`,
      `${crypto.createHash("sha256").update("second").digest("hex")}  node_modules/sample-package/nested/second.js`,
    ].sort();
    const expectedChecksum = crypto
      .createHash("sha256")
      .update(expectedLines.join("\n"))
      .digest("hex");

    assert.equal(firstResult.fileCount, 2);
    assert.equal(firstResult.checksum, expectedChecksum);
    assert.equal(secondResult.checksum, expectedChecksum);
  } finally {
    fs.rmSync(projectRoot, { recursive: true, force: true });
  }
});
