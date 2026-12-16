# latihan-dependensi-build

Proyek latihan Standarisasi Coding Pertemuan 13: standar pengelolaan dependensi dan build.

## Prasyarat
Node.js 20.11.1 (lihat `.nvmrc`), npm, Git, dan Docker.

## Cara build dan menjalankan
```bash
npm ci
npm run lint
npm test
npm run build
npm start            # http://localhost:3000
```

## Docker
```bash
docker build -t latihan-app:1.0.0 .
docker run -d -p 3000:3000 --name latihan latihan-app:1.0.0
curl http://localhost:3000
docker stop latihan
docker rm latihan
```

## Pipeline CI
lint → test → build (termasuk build image dan uji container) → security-audit.

## Dokumentasi dependensi
Lihat [docs/dependencies.md](docs/dependencies.md).
