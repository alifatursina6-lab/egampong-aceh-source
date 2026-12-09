# E-GAMPONG ACEH — Sistem Administrasi Gampong (Multi-Platform)

Repositori terpadu untuk membangun **Web**, **Android APK**, **Windows (.exe)**, dan **Linux (.AppImage / .deb)** secara otomatis di GitHub.

## Struktur
- `index.html` — Versi Web (siap untuk **GitHub Pages**).
- `android/` — Proyek Android WebView (Gradle + JDK 17).
- `desktop/` — Proyek Desktop Electron (Windows NSIS `.exe` & Linux `.AppImage` / `.deb`).
- `.github/workflows/` — Otomatisasi GitHub Actions untuk build APK, EXE, dan Linux.

## Cara Build di GitHub
1. Push seluruh isi folder ini ke branch `main` (atau `master`) repositori GitHub Anda.
2. Buka tab **Actions** di repositori GitHub Anda.
3. Tunggu dua workflow selesai berjalan (atau klik **Run workflow** secara manual):
   - **Build E-Gampong APK (Android)** -> unduh `E-Gampong-Aceh-APK` di bagian **Artifacts**.
   - **Build Windows EXE & Linux AppImage/DEB** -> unduh `E-Gampong-Windows-EXE-Installer` dan `E-Gampong-Linux-AppImage-DEB` di bagian **Artifacts**.
4. (Opsional) Aktifkan **Settings -> Pages -> Deploy from a branch (`main` / `/ (root)`)** untuk menjalankan versi Web secara online (termasuk Login Google).
