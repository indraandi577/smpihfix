-- Sample data untuk testing
-- Jangan dijalankan di production!

INSERT INTO pendaftaran (
    nama_lengkap,
    tempat_lahir,
    tanggal_lahir,
    jenis_kelamin,
    agama,
    alamat,
    asal_sekolah,
    no_telp_siswa,
    nama_ayah,
    nama_ibu,
    pekerjaan_ayah,
    pekerjaan_ibu,
    no_telp_ortu,
    email_ortu,
    tanggal_daftar
) VALUES 
(
    'Ahmad Fauzi',
    'Kebumen',
    '2011-05-15',
    'Laki-laki',
    'Islam',
    'Jl. Merdeka No. 123, Kebumen',
    'SD Negeri 1 Kebumen',
    '081234567890',
    'Budi Santoso',
    'Siti Aminah',
    'Wiraswasta',
    'Ibu Rumah Tangga',
    '081234567891',
    'budi.santoso@email.com',
    NOW()
),
(
    'Siti Nurhaliza',
    'Kebumen',
    '2011-08-20',
    'Perempuan',
    'Islam',
    'Jl. Sudirman No. 45, Kebumen',
    'SD Muhammadiyah Kebumen',
    '081234567892',
    'Hadi Wijaya',
    'Dewi Lestari',
    'PNS',
    'Guru',
    '081234567893',
    'hadi.wijaya@email.com',
    NOW()
);
