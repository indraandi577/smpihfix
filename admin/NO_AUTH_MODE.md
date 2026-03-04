# Mode Tanpa Authentication (Testing Mode)

## Status: ✅ AKTIF

Authentication sudah dinonaktifkan untuk testing. Dashboard bisa diakses langsung tanpa login.

## Cara Akses Dashboard:

### Option 1: Langsung ke Dashboard
```
http://localhost:8000/admin/dashboard.html
```

### Option 2: Via Index Admin
```
http://localhost:8000/admin/
atau
http://localhost:8000/admin/index.html
```

---

## Yang Sudah Diubah:

### 1. File: `admin/js/dashboard.js`
- ✅ Auth check di-disable
- ✅ Load data langsung tanpa cek session
- ✅ Logout button disabled
- ✅ Email badge menampilkan "Admin (No Auth)"

### 2. File: `admin/index.html` (BARU)
- ✅ Landing page admin dengan 2 tombol:
  - Dashboard (tanpa login)
  - Login page (untuk testing)

---

## Cara Mengaktifkan Kembali Authentication:

Jika sudah berhasil setup Supabase dan mau aktifkan login lagi:

### Edit file: `admin/js/dashboard.js`

**Uncomment bagian ini:**

```javascript
// Ganti ini:
// checkAuth();

// Jadi ini:
checkAuth();
```

**Dan uncomment function checkAuth:**

```javascript
async function checkAuth() {
    // Hapus comment ini:
    /*
    const { data: { session } } = await window.supabaseClient.auth.getSession();
    if (!session) {
        window.location.href = 'login.html';
        return;
    }
    document.getElementById('adminEmail').textContent = session.user.email;
    loadData();
    */
    
    // Jadi seperti ini (tanpa comment):
    const { data: { session } } = await window.supabaseClient.auth.getSession();
    if (!session) {
        window.location.href = 'login.html';
        return;
    }
    document.getElementById('adminEmail').textContent = session.user.email;
    loadData();
}
```

**Dan aktifkan kembali logout:**

```javascript
async function logout() {
    if (!confirm('Yakin ingin logout?')) return;
    
    // Uncomment ini:
    await window.supabaseClient.auth.signOut();
    window.location.href = 'login.html';
}
```

---

## Testing Sekarang:

1. **Jalankan server:**
   ```bash
   python -m http.server 8000
   ```

2. **Buka browser:**
   ```
   http://localhost:8000/admin/
   ```

3. **Klik "Buka Dashboard"**

4. **Dashboard langsung terbuka tanpa login!** 🎉

---

## Fitur yang Masih Berfungsi:

✅ Lihat semua data pendaftaran
✅ Search & filter data
✅ View detail pendaftar
✅ Delete data
✅ Export to CSV
✅ Statistik real-time
✅ Responsive design

---

## Catatan Penting:

⚠️ **Mode ini hanya untuk testing/development!**

Untuk production:
- Harus aktifkan authentication lagi
- Setup Supabase dengan benar
- Gunakan RLS (Row Level Security)

---

## Troubleshooting:

### Dashboard masih redirect ke login?
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+F5)
- Pastikan file dashboard.js sudah ter-update

### Data tidak muncul?
- Cek js/supabase-config.js sudah diisi
- Cek ada data di Supabase table
- Lihat console browser (F12) untuk error

### Error "supabaseClient is not defined"?
- Pastikan file supabase-config.js ter-load
- Cek script tag di dashboard.html

---

Selamat testing! 🚀
