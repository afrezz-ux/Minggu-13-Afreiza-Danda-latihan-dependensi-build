# Diagnosis Studi Kasus 2
Reproduksi: paket `ms` dipasang di laptop dengan `--no-save`, dan `package-lock.json` ada di `.gitignore`.

| Langkah | Temuan | Perbaikan |
|---|---|---|
| 1. Lockfile | Tidak di-commit | Commit lockfile |
| 2. Perintah install | `npm install` | `npm ci` |
| 3. Versi Node | Tidak ada `.nvmrc` | `.nvmrc` + `node-version-file` |
| 4. Cache CI | Belum ada | Cache npm berdasarkan `package-lock.json` |
| 5. Environment | Kode contoh tidak membaca variabel env | Tidak perlu perubahan |

Akar masalah: `ms` tidak tercatat di `package.json`. Diff perbaikan ada di `perbaikan.patch`.
