# Cara Preview Website di Localhost

Ada beberapa cara untuk menjalankan website ini di localhost. Pilih salah satu yang paling mudah untuk Anda.

## Metode 1: Live Server (VS Code Extension) - PALING MUDAH ⭐

### Langkah-langkah:

1. **Install VS Code** (jika belum punya)
   - Download di: https://code.visualstudio.com/

2. **Install Extension Live Server**
   - Buka VS Code
   - Klik icon Extensions (Ctrl+Shift+X)
   - Cari "Live Server"
   - Install yang dari Ritwick Dey

3. **Jalankan Website**
   - Buka folder project di VS Code
   - Klik kanan pada file `index.html`
   - Pilih "Open with Live Server"
   - Browser otomatis terbuka di `http://127.0.0.1:5500`

4. **Akses Admin Panel**
   - Buka `http://127.0.0.1:5500/admin/login.html`

### Keuntungan:
✅ Auto reload saat file berubah
✅ Tidak perlu install apa-apa lagi
✅ Paling mudah untuk development

---

## Metode 2: Python HTTP Server

### Jika sudah punya Python:

1. **Buka Terminal/CMD** di folder project

2. **Jalankan command:**

   **Python 3:**
   ```bash
   python -m http.server 8000
   ```

   **Python 2:**
   ```bash
   python -m SimpleHTTPServer 8000
   ```

3. **Buka browser:**
   - Website: `http://localhost:8000`
   - Admin: `http://localhost:8000/admin/login.html`

4. **Stop server:** Tekan `Ctrl+C` di terminal

---

## Metode 3: Node.js HTTP Server

### Jika sudah punya Node.js:

1. **Install http-server** (sekali saja):
   ```bash
   npm install -g http-server
   ```

2. **Jalankan di folder project:**
   ```bash
   http-server -p 8000
   ```

3. **Buka browser:**
   - Website: `http://localhost:8000`
   - Admin: `http://localhost:8000/admin/login.html`

---

## Metode 4: PHP Built-in Server

### Jika sudah punya PHP:

1. **Buka Terminal/CMD** di folder project

2. **Jalankan:**
   ```bash
   php -S localhost:8000
   ```

3. **Buka browser:**
   - Website: `http://localhost:8000`
   - Admin: `http://localhost:8000/admin/login.html`

---

## Metode 5: XAMPP/WAMP (Untuk yang sudah punya)

### Jika sudah install XAMPP/WAMP:

1. **Copy folder project** ke:
   - XAMPP: `C:\xampp\htdocs\smp-ih-kebumen`
   - WAMP: `C:\wamp64\www\smp-ih-kebumen`

2. **Start Apache** di XAMPP/WAMP Control Panel

3. **Buka browser:**
   - Website: `http://localhost/smp-ih-kebumen`
   - Admin: `http://localhost/smp-ih-kebumen/admin/login.html`

---

## Metode 6: Langsung Buka File (Tidak Disarankan)

Bisa langsung double-click `index.html`, tapi:
- ❌ Beberapa fitur mungkin tidak jalan
- ❌ CORS error untuk fetch/API
- ❌ Tidak cocok untuk testing Supabase

---

## Setup Supabase Sebelum Testing

Sebelum test admin panel, pastikan sudah:

### 1. Setup Supabase Project
- Buat project di https://supabase.com
- Jalankan SQL di `database/create_table_pendaftaran.sql`
- (Opsional) Insert sample data dari `database/sample_data.sql`

### 2. Update Credentials
Edit file `js/supabase-config.js`:
```javascript
const SUPABASE_URL = 'https://xxxxx.supabase.co'; // Ganti ini
const SUPABASE_ANON_KEY = 'eyJxxx...'; // Ganti ini
```

### 3. Buat Admin User
Di Supabase Dashboard:
- Authentication > Users > Add user
- Email: admin@smpihkebumen.sch.id
- Password: (buat password kuat)

---

## Testing Flow

### 1. Test Website Utama
```
http://localhost:8000/
http://localhost:8000/tentang.html
http://localhost:8000/informasi.html
http://localhost:8000/kontak.html
http://localhost:8000/pendaftaran.html
```

### 2. Test Form Pendaftaran
- Isi form di halaman pendaftaran
- Submit
- Cek di Supabase > Table Editor > pendaftaran
- Data harus masuk ✅

### 3. Test Admin Panel
- Buka `http://localhost:8000/admin/login.html`
- Login dengan email/password admin
- Lihat dashboard dengan data pendaftaran
- Test search, filter, view detail, delete
- Test export to CSV

---

## Troubleshooting

### Port sudah dipakai
Jika port 8000 sudah dipakai, ganti ke port lain:
```bash
python -m http.server 3000
http-server -p 3000
php -S localhost:3000
```

### CORS Error
- Jangan buka file langsung (file://)
- Harus pakai localhost server

### Supabase Error
- Cek credentials di `js/supabase-config.js`
- Cek RLS policy sudah benar
- Cek admin user sudah dibuat

### Admin tidak bisa login
- Pastikan user sudah dibuat di Supabase Auth
- Cek email/password benar
- Lihat console browser (F12) untuk error

---

## Rekomendasi Saya 🎯

**Untuk Development:**
→ Pakai **Live Server (VS Code)** - paling praktis!

**Untuk Testing:**
→ Pakai **Python HTTP Server** - simple, no install

**Untuk Production:**
→ Deploy ke hosting (Netlify, Vercel, dll)

---

## Quick Start (Paling Cepat)

```bash
# 1. Buka terminal di folder project
cd path/to/project

# 2. Jalankan server (pilih salah satu)
python -m http.server 8000

# 3. Buka browser
# Website: http://localhost:8000
# Admin: http://localhost:8000/admin/login.html
```

Selesai! 🚀

---

Need help? Tanya aja bung! 😊
