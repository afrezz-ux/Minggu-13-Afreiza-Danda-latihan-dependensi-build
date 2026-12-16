# Dependensi Proyek

## Daftar dan alasan pemilihan
| Paket | Versi | Jenis | Alasan |
|---|---|---|---|
| express | 4.22.3 | production | Framework HTTP sederhana. Tetap di seri 4 agar tidak ada breaking change. |
| eslint | 9.39.4 | development | Lint. Seri 10 membutuhkan Node yang lebih baru dari 20.11.1. |
| @eslint/js | 9.39.4 | development | Aturan rekomendasi ESLint. |
| globals | 17.6.0 | development | Daftar variabel global Node.js untuk ESLint. |

Pengujian memakai `node:test` bawaan Node sehingga tidak menambah dependensi.

## Kebijakan versi dan update
- Aplikasi memakai versi exact dan `package-lock.json` yang di-commit.
- CI dan Docker memakai `npm ci`.
- Patch: digabung bila CI hijau. Minor: review ringan. Major: baca changelog dan uji menyeluruh.
- Dependabot memeriksa npm tiap minggu, Docker dan GitHub Actions tiap bulan.

## Prosedur update
1. Buat branch baru.
2. `npm install <paket>@<versi> --save-exact`
3. `npm run lint`, `npm test`, `npm audit`
4. Buat Pull Request, tunggu CI hijau, lalu merge.

## Catatan risiko
- ESLint 9 sudah berstatus deprecated (hanya dipakai saat development).
- Node 20 sudah melewati masa dukungan (EOL April 2026). Versi 20.11.1 dipakai karena ditetapkan modul; produksi nyata sebaiknya pindah ke LTS yang masih didukung.
- `npm audit` hanya memeriksa paket npm, bukan isi image Docker atau runtime Node.

## Studi Kasus 1: Dependency Hell
`service-a` memakai chalk 4.1.2 (CommonJS), `service-b` memakai chalk 5.3.0 (ESM, breaking change).
Strategi: **isolasi container**.

```
            satu server
  +-------------------+   +-------------------+
  | container A :3001 |   | container B :3002 |
  | chalk 4.1.2       |   | chalk 5.3.0       |
  +-------------------+   +-------------------+
```

| Strategi | Kelebihan | Kekurangan |
|---|---|---|
| Container terpisah (dipilih) | Dependensi dan runtime benar-benar terpisah | Image dan sumber daya bertambah |
| npm workspaces | Satu repo, mudah dikelola | Proses dan lockfile tetap dikelola bersama |
| overrides / resolutions | Tetap satu runtime | Memaksa satu versi dapat merusak service yang butuh API lama |

Bukti konfigurasi: `studi-kasus/dependency-hell/`.
