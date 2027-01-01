# Perpustakaan Skill GE Creator — Versi Web

Katalog 53 gaya video GE Creator: contoh video tiap gaya, tombol
"Buat Video dari Judul" dengan preview storyboard, paket Skill Pro +
Render Video Jadi, dan tombol pesan WhatsApp Zafhran Mirza Digital
085175425058.

**Developer: Galuh Erlangga, ST**

## Alur update otomatis
1. Batch contoh/gaya baru selesai di katalog utama (Muse).
2. File web disusun ulang ke folder ini (index.html + assets/*.b64.txt).
3. Dorong (push) ke repo ini cabang `main`.
4. GitHub Actions (`.github/workflows/pages.yml`) menerbitkan ulang
   GitHub Pages sendiri. Link publik tidak berubah, isinya terbaru.
   Tidak ada ketukan sinkron manual.

## Catatan aset
Video/poster contoh disimpan sebagai teks base64 (`assets/*.mp4.b64.txt`,
`assets/*.jpg.b64.txt`) dan diterjemahkan `sw.js` (service worker)
menjadi video/gambar saat dibuka, lalu disimpan di cache browser.
Cara ini membuat seluruh katalog bisa didorong lewat konektor GitHub
tanpa unggahan biner, dan tetap ringan dibuka di HP.

## Domain
Subdomain tujuan: `katalog.geproductionstudio.my.id`
(DNS DomaiNesia: CNAME `katalog` -> `<akun>.github.io`, lalu isi
file `CNAME` di repo ini dengan subdomain tersebut dan aktifkan
Enforce HTTPS di Settings > Pages.)

## Supabase
Skema tabel katalog ada di `supabase/schema.sql`. Web saat ini jalan
dari data statis di index.html; setelah project Supabase dibuat dan
tabel terisi, data gaya bisa dibaca dari Supabase supaya penambahan
gaya cukup dari tabel.
