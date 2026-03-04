# Website SMP Integral Hidayatullah Kebumen

Website sekolah modern dengan desain Gen Z untuk SMP Integral Hidayatullah Kebumen.

## Fitur

- 🏠 Landing Page yang menarik
- 📖 Halaman Tentang Kami
- ℹ️ Halaman Informasi (Program, Fasilitas, Ekstrakurikuler)
- 📞 Halaman Kontak
- 📝 Halaman Pendaftaran Online dengan Supabase

## Teknologi

- HTML5
- Bootstrap 5.3.2
- Bootstrap Icons
- Supabase (Database)
- Vanilla JavaScript

## Setup Supabase

1. Buat akun di [Supabase](https://supabase.com)
2. Buat project baru
3. Buat tabel `pendaftaran` dengan kolom:
   - id (int8, primary key, auto-increment)
   - nama_lengkap (text)
   - tempat_lahir (text)
   - tanggal_lahir (date)
   - jenis_kelamin (text)
   - agama (text)
   - alamat (text)
   - asal_sekolah (text)
   - no_telp_siswa (text)
   - nama_ayah (text)
   - nama_ibu (text)
   - pekerjaan_ayah (text)
   - pekerjaan_ibu (text)
   - no_telp_ortu (text)
   - email_ortu (text)
   - tanggal_daftar (timestamp)
   - created_at (timestamp, default: now())

4. Copy URL dan Anon Key dari Settings > API
5. Paste ke file `js/supabase-config.js`

## Cara Menjalankan

1. Buka file `index.html` di browser
2. Atau gunakan live server untuk development

## Struktur File

```
├── index.html              # Landing page
├── tentang.html           # Halaman tentang
├── informasi.html         # Halaman informasi
├── kontak.html            # Halaman kontak
├── pendaftaran.html       # Halaman pendaftaran
├── css/
│   └── style.css          # Styling
├── js/
│   ├── main.js            # JavaScript utama
│   ├── supabase-config.js # Konfigurasi Supabase
│   └── registration.js    # Handler pendaftaran
└── README.md
```

## Customisasi

- Ganti placeholder foto dengan foto sekolah asli
- Update informasi kontak di footer
- Sesuaikan warna di `css/style.css` (variabel CSS)
- Tambahkan Google Maps di halaman kontak

## Catatan

- Website ini responsive dan mobile-friendly
- Desain menggunakan gradient modern dan animasi smooth
- Form pendaftaran terintegrasi dengan Supabase

---
Dibuat dengan ❤️ untuk SMP Integral Hidayatullah Kebumen
