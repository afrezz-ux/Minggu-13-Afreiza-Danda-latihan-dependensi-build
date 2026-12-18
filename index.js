"use strict";

const express = require("express");

const DEFAULT_PORT = 3000;
const app = express();

/**
 * Sends the greeting returned by the root endpoint.
 * @param {import('express').Request} request
 * @param {import('express').Response} response
 */
function handleRootRequest(request, response) {
  response.json({
    message: "Halo dari latihan dependensi & build",
    version: "1.0.0",
  });
}

app.get("/", handleRootRequest);

/**
 * Starts the HTTP server on the requested port.
 * @param {string | number} port
 * @returns {import('node:http').Server}
 */
function startServer(port = process.env.PORT || DEFAULT_PORT) {
  return app.listen(port, () => console.log(`Server berjalan di port ${port}`));
}

if (require.main === module) {
  startServer();
}

module.exports = app;
