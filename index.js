'use strict';

const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.json({ message: 'Halo dari latihan dependensi & build', version: '1.0.0' });
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Server berjalan di port ${port}`));
}

module.exports = app;
const = ;
