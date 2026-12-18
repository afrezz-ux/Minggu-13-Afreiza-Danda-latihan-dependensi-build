"use strict";

const test = require("node:test");
const assert = require("node:assert");
const app = require("../index");

test("GET / mengembalikan status 200 dan pesan", async (t) => {
  const server = app.listen(0);
  t.after(() => server.close());

  const res = await fetch(`http://127.0.0.1:${server.address().port}/`);
  const body = await res.json();

  assert.strictEqual(res.status, 200);
  assert.strictEqual(body.message, "Halo dari latihan dependensi & build");
  assert.strictEqual(body.version, "1.0.0");
});
