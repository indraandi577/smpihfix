# Database Setup untuk SMP Integral Hidayatullah Kebumen

## Cara Setup Database di Supabase

### 1. Login ke Supabase
- Buka [https://supabase.com](https://supabase.com)
- Login atau buat akun baru

### 2. Buat Project Baru
- Klik "New Project"
- Isi nama project: `smp-ih-kebumen`
- Pilih region terdekat (Singapore untuk Indonesia)
- Buat password database yang kuat
- Tunggu project selesai dibuat (~2 menit)

### 3. Jalankan SQL Script
- Di dashboard Supabase, klik menu "SQL Editor" di sidebar kiri
- Klik "New Query"
- Copy paste isi file `create_table_pendaftaran.sql`
- Klik "Run" atau tekan Ctrl+Enter
- Tabel berhasil dibuat! ✅

### 4. (Opsional) Insert Sample Data
- Untuk testing, bisa jalankan `sample_data.sql`
- Jangan jalankan di production!

### 5. Dapatkan API Credentials
- Klik menu "Settings" > "API"
- Copy:
  - **Project URL** (contoh: https://xxxxx.supabase.co)
  - **anon public key** (key yang panjang)
- Paste ke file `js/supabase-config.js`

### 6. Test Connection
- Buka website di browser
- Coba isi form pendaftaran
- Cek di Supabase: Table Editor > pendaftaran
- Data harus masuk! 🎉

## Struktur Tabel

```
pendaftaran
├── id (BIGSERIAL, PRIMARY KEY)
├── nama_lengkap (TEXT, NOT NULL)
├── tempat_lahir (TEXT, NOT NULL)
├── tanggal_lahir (DATE, NOT NULL)
├── jenis_kelamin (TEXT, NOT NULL)
├── agama (TEXT, NOT NULL)
├── alamat (TEXT, NOT NULL)
├── asal_sekolah (TEXT, NOT NULL)
├── no_telp_siswa (TEXT)
├── nama_ayah (TEXT, NOT NULL)
├── nama_ibu (TEXT, NOT NULL)
├── pekerjaan_ayah (TEXT, NOT NULL)
├── pekerjaan_ibu (TEXT, NOT NULL)
├── no_telp_ortu (TEXT, NOT NULL)
├── email_ortu (TEXT, NOT NULL)
├── tanggal_daftar (TIMESTAMP, NOT NULL)
└── created_at (TIMESTAMP, DEFAULT NOW())
```

## Security (Row Level Security)

Script sudah include RLS policies:
- ✅ Public bisa INSERT (daftar)
- ✅ Hanya authenticated users bisa SELECT/UPDATE/DELETE
- ✅ Data pendaftar aman dari akses publik

## Query Berguna

### Lihat semua pendaftaran
```sql
SELECT * FROM pendaftaran ORDER BY tanggal_daftar DESC;
```

### Lihat pendaftaran hari ini
```sql
SELECT * FROM pendaftaran 
WHERE DATE(tanggal_daftar) = CURRENT_DATE;
```

### Hitung total pendaftar
```sql
SELECT COUNT(*) as total_pendaftar FROM pendaftaran;
```

### Cari berdasarkan nama
```sql
SELECT * FROM pendaftaran 
WHERE nama_lengkap ILIKE '%ahmad%';
```

## Troubleshooting

### Error: "new row violates row-level security policy"
- Pastikan policy untuk INSERT sudah dibuat
- Atau disable RLS sementara untuk testing

### Error: "relation pendaftaran does not exist"
- Tabel belum dibuat, jalankan `create_table_pendaftaran.sql`

### Data tidak masuk
- Cek console browser (F12) untuk error
- Pastikan API credentials sudah benar
- Cek network tab untuk melihat request/response

## Tips

1. Backup data secara berkala
2. Monitor usage di Supabase dashboard
3. Gunakan environment variables untuk credentials di production
4. Jangan commit API keys ke Git!

---
Need help? Check [Supabase Documentation](https://supabase.com/docs)
