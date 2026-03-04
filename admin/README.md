# Admin Panel - SMP Integral Hidayatullah Kebumen

Dashboard admin untuk mengelola data pendaftaran siswa baru.

## Fitur

- 🔐 Login dengan Supabase Authentication
- 📊 Dashboard dengan statistik real-time
- 📋 Tabel data pendaftaran lengkap
- 🔍 Search & Filter data
- 👁️ Detail view untuk setiap pendaftar
- 🗑️ Hapus data pendaftaran
- 📥 Export data ke Excel/CSV
- 📱 Responsive design

## Cara Setup

### 1. Setup Authentication di Supabase

1. Login ke Supabase Dashboard
2. Pilih project Anda
3. Klik "Authentication" di sidebar
4. Klik "Add user" untuk membuat admin
5. Masukkan:
   - Email: admin@smpihkebumen.sch.id (atau email lain)
   - Password: (buat password yang kuat)
6. Klik "Create user"

### 2. Update RLS Policy (Jika Perlu)

Jika belum, pastikan policy di tabel `pendaftaran` sudah benar:

```sql
-- Policy untuk authenticated users bisa read
CREATE POLICY "Enable read for authenticated users" ON pendaftaran
    FOR SELECT
    USING (auth.role() = 'authenticated');

-- Policy untuk authenticated users bisa delete
CREATE POLICY "Enable delete for authenticated users" ON pendaftaran
    FOR DELETE
    USING (auth.role() = 'authenticated');
```

### 3. Akses Admin Panel

1. Buka `admin/login.html` di browser
2. Login dengan email dan password yang sudah dibuat
3. Anda akan diarahkan ke dashboard

## Struktur File

```
admin/
├── login.html              # Halaman login
├── dashboard.html          # Dashboard utama
├── css/
│   └── admin.css          # Styling admin panel
├── js/
│   ├── login.js           # Handler login
│   └── dashboard.js       # Handler dashboard & data
└── README.md
```

## Fitur Dashboard

### Statistik Cards
- Total Pendaftar
- Pendaftar Hari Ini
- Total Laki-laki
- Total Perempuan

### Tabel Data
- Menampilkan semua data pendaftaran
- Sortir otomatis berdasarkan tanggal terbaru
- Pagination (jika data banyak)

### Search & Filter
- Search by: nama, email, telepon
- Filter by: jenis kelamin
- Filter by: tanggal pendaftaran

### Actions
- **View Detail**: Lihat detail lengkap pendaftar
- **Delete**: Hapus data pendaftaran
- **Export**: Download data ke CSV/Excel
- **Refresh**: Reload data terbaru

## Keamanan

✅ Protected dengan Supabase Authentication
✅ Row Level Security (RLS) enabled
✅ Hanya authenticated users yang bisa akses data
✅ Auto redirect jika belum login

## Tips Penggunaan

1. **Backup Data Berkala**
   - Export data secara rutin
   - Simpan file CSV sebagai backup

2. **Jangan Share Credentials**
   - Password admin harus rahasia
   - Gunakan password yang kuat

3. **Monitor Pendaftaran**
   - Cek dashboard setiap hari
   - Perhatikan statistik pendaftar

4. **Verifikasi Data**
   - Cek detail setiap pendaftar
   - Pastikan data lengkap dan valid

## Troubleshooting

### Tidak bisa login
- Pastikan email dan password benar
- Cek di Supabase > Authentication > Users
- Pastikan user sudah dibuat

### Data tidak muncul
- Cek RLS policy sudah benar
- Pastikan sudah login sebagai authenticated user
- Cek console browser (F12) untuk error

### Export tidak berfungsi
- Pastikan browser support download
- Cek popup blocker tidak aktif

## Pengembangan Selanjutnya

Fitur yang bisa ditambahkan:
- [ ] Edit data pendaftaran
- [ ] Status pendaftaran (diterima/ditolak)
- [ ] Email notification ke pendaftar
- [ ] Print kartu pendaftaran
- [ ] Upload dokumen pendukung
- [ ] Multi-user admin dengan role
- [ ] Activity log
- [ ] Advanced analytics

---
Need help? Contact developer
