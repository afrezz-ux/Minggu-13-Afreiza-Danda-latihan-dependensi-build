import http from 'node:http';
import chalk from 'chalk'; // chalk 5: ESM saja (breaking change)

http
  .createServer((req, res) => res.end('service-b memakai chalk 5\n'))
  .listen(process.env.PORT || 3000, () => console.log(chalk.blue('service-b berjalan')));
