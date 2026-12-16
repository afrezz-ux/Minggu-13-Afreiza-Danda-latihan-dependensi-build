'use strict';

const http = require('node:http');
const chalk = require('chalk'); // chalk 4: CommonJS

http
  .createServer((req, res) => res.end('service-a memakai chalk 4\n'))
  .listen(process.env.PORT || 3000, () => console.log(chalk.green('service-a berjalan')));
