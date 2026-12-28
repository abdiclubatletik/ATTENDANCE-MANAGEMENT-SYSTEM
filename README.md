# Abdi Atletik — Absensi Wajah

Sistem absensi atletik berbasis pengenalan wajah (face recognition), dibangun dari referensi Abdi Academy (QR) dengan perubahan: absen pakai wajah, bisa pakai HP teman, registrasi wajah+nama sekali, pilih pelatih dari dropdown.

## Jadwal
- Senin 15:00 — Jersey Hitam
- Selasa 15:00 — Jersey Merah
- Rabu 15:00 — Jersey Hitam
- Sabtu 05:50 — Jersey Merah

Pelatih: M.SURODIN, ADE FADZLI KURNIAWAN, CANDRA ARI PUSPITA, AMI SYAIFULOH

## Setup Backend (Google Apps Script)
1. Buka https://script.google.com → New Project
2. Hapus isi default, paste seluruh isi `code.gs`
3. Jalankan fungsi `setupSheets` sekali (membuat sheet + admin default `admin123` / `atletik2026`)
4. Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone
5. Salin URL deployment. Semua file HTML sudah memakai URL tersebut; kalau URL deployment berubah, perbarui konstanta `API` di `index.html`, `atlet.html`, `pelatih.html`, dan `admin.html`.

## Hosting (GitHub Pages)
1. Upload `index.html`, `atlet.html`, `pelatih.html`, `admin.html`, dan `logo.png` ke repo
2. Settings → Pages → Deploy from branch
3. Buka URL Pages

## Catatan
- Setiap user absen 1x per sesi; saat admin menutup sesi, atlet yang belum absen otomatis ALFA.
- Admin hanya bisa membuka sesi sesuai jadwal (Senin/Selasa/Rabu 15:00, Sabtu 05:50).
- Model wajah dimuat dari CDN (butuh internet pertama kali).
- Kamera butuh HTTPS atau localhost.
- User baru klik "Daftarkan Wajah Anda", isi nama + peran, ambil wajah. Setelah terdaftar, halaman otomatis ke halaman role.
