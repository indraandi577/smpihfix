# Troubleshooting Login Admin

## Masalah: "Login gagal! Periksa email dan password Anda"

### Kemungkinan 1: Email Confirmation Required ⚠️

**Masalah:** Supabase default memerlukan konfirmasi email dulu sebelum bisa login.

**Solusi:**

#### Option A: Disable Email Confirmation (Untuk Development)
1. Login ke Supabase Dashboard
2. Klik **Authentication** → **Settings** (atau **Providers**)
3. Scroll ke bawah cari **"Email Auth"** atau **"Email Confirmation"**
4. **DISABLE** opsi **"Enable email confirmations"**
5. Klik **Save**
6. Coba login lagi

#### Option B: Confirm Email Manual
1. Di Supabase Dashboard → **Authentication** → **Users**
2. Cari user yang tadi dibuat
3. Klik user tersebut
4. Lihat kolom **"Email Confirmed"** atau **"Confirmed"**
5. Jika belum confirmed, klik tombol untuk confirm manual
6. Atau cek inbox email untuk link konfirmasi

---

### Kemungkinan 2: Supabase Config Salah ❌

**Cek file `js/supabase-config.js`:**

```javascript
// Pastikan sudah diganti, bukan masih placeholder
const SUPABASE_URL = 'YOUR_SUPABASE_URL'; // ❌ SALAH
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY'; // ❌ SALAH

// Harus seperti ini:
const SUPABASE_URL = 'https://xxxxx.supabase.co'; // ✅ BENAR
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'; // ✅ BENAR (panjang)
```

**Cara dapat credentials yang benar:**
1. Supabase Dashboard → **Settings** → **API**
2. Copy **Project URL** (ada https://)
3. Copy **anon public** key (yang panjang, bukan service_role!)

---

### Kemungkinan 3: User Belum Dibuat dengan Benar 🔐

**Cek di Supabase:**
1. **Authentication** → **Users**
2. Pastikan user ada di list
3. Pastikan **Email Confirmed** = ✅ (centang hijau)
4. Jika ada tanda ⚠️ atau ❌, user belum confirmed

**Cara buat user yang benar:**
1. **Authentication** → **Users** → **Add user**
2. Pilih **"Create new user"** (bukan "Invite")
3. Isi email dan password
4. **PENTING:** Jika ada opsi **"Auto Confirm User"**, centang itu!
5. Klik **Create user**

---

### Kemungkinan 4: Password Salah Ketik 🔤

**Tips:**
- Copy-paste password dari notepad
- Pastikan tidak ada spasi di awal/akhir
- Cek Caps Lock
- Password case-sensitive (huruf besar/kecil beda)

---

### Kemungkinan 5: CORS atau Network Error 🌐

**Cek:**
1. Buka browser console (F12)
2. Lihat tab **Network**
3. Coba login lagi
4. Lihat request ke Supabase
5. Jika ada error CORS atau 403, berarti config salah

---

## Cara Debug Step by Step:

### Step 1: Cek Console Browser
```
1. Buka halaman login
2. Tekan F12
3. Klik tab "Console"
4. Coba login
5. Lihat error message yang muncul
6. Screenshot dan kirim ke saya jika perlu
```

### Step 2: Test Supabase Connection
Buka browser console di halaman login, paste ini:

```javascript
// Test connection
console.log('Supabase URL:', window.supabaseClient.supabaseUrl);
console.log('Supabase Key:', window.supabaseClient.supabaseKey ? 'Ada' : 'Tidak ada');

// Test auth
window.supabaseClient.auth.getSession().then(res => {
    console.log('Session:', res);
});
```

### Step 3: Test Login Manual
Di browser console, paste ini (ganti email/password):

```javascript
window.supabaseClient.auth.signInWithPassword({
    email: 'admin@smpihkebumen.sch.id',
    password: 'passwordanda'
}).then(result => {
    console.log('Login result:', result);
    if (result.error) {
        console.error('Error detail:', result.error);
    } else {
        console.log('Login berhasil!');
    }
});
```

---

## Solusi Cepat (Quick Fix):

### 1. Disable Email Confirmation
```
Supabase → Authentication → Settings → 
Disable "Enable email confirmations" → Save
```

### 2. Buat User Baru dengan Auto Confirm
```
Supabase → Authentication → Users → Add user →
☑️ Auto Confirm User (centang ini!)
```

### 3. Update Config
```javascript
// js/supabase-config.js
const SUPABASE_URL = 'https://xxxxx.supabase.co'; // Dari Settings > API
const SUPABASE_ANON_KEY = 'eyJxxx...'; // Dari Settings > API (anon public)
```

---

## Checklist Sebelum Login:

- [ ] User sudah dibuat di Supabase Authentication
- [ ] Email confirmed (atau email confirmation disabled)
- [ ] SUPABASE_URL sudah diisi dengan benar (ada https://)
- [ ] SUPABASE_ANON_KEY sudah diisi (key yang panjang)
- [ ] Server localhost sudah jalan
- [ ] Browser console tidak ada error merah

---

## Jika Masih Gagal:

Coba cara ini:

### Reset Semua dan Mulai dari Awal:

1. **Hapus user lama** di Supabase → Authentication → Users
2. **Disable email confirmation:**
   - Authentication → Settings
   - Cari "Enable email confirmations"
   - Toggle OFF (disable)
   - Save

3. **Buat user baru:**
   - Authentication → Users → Add user
   - Email: `test@example.com`
   - Password: `Test123456!`
   - Jika ada "Auto Confirm User", centang!
   - Create user

4. **Cek user status:**
   - Pastikan ada centang hijau di kolom "Confirmed"

5. **Test login:**
   - Email: `test@example.com`
   - Password: `Test123456!`

---

## Error Messages dan Artinya:

| Error Message | Artinya | Solusi |
|--------------|---------|--------|
| Invalid login credentials | Email/password salah | Cek email dan password |
| Email not confirmed | Email belum dikonfirmasi | Disable email confirmation atau confirm manual |
| Invalid API key | Config Supabase salah | Cek js/supabase-config.js |
| User not found | User belum dibuat | Buat user di Authentication |
| Network error | Tidak bisa connect ke Supabase | Cek internet, cek URL |

---

## Butuh Bantuan Lebih?

Kirim screenshot:
1. Halaman Supabase → Authentication → Users (list user)
2. Browser console saat login (F12 → Console tab)
3. File js/supabase-config.js (sensor API key-nya)

Saya akan bantu debug lebih detail! 😊
