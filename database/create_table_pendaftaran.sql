-- SQL Script untuk membuat tabel pendaftaran
-- Untuk Supabase Database

-- Buat tabel pendaftaran
CREATE TABLE IF NOT EXISTS pendaftaran (
    id BIGSERIAL PRIMARY KEY,
    nama_lengkap TEXT NOT NULL,
    tempat_lahir TEXT NOT NULL,
    tanggal_lahir DATE NOT NULL,
    jenis_kelamin TEXT NOT NULL,
    agama TEXT NOT NULL,
    alamat TEXT NOT NULL,
    asal_sekolah TEXT NOT NULL,
    no_telp_siswa TEXT,
    nama_ayah TEXT NOT NULL,
    nama_ibu TEXT NOT NULL,
    pekerjaan_ayah TEXT NOT NULL,
    pekerjaan_ibu TEXT NOT NULL,
    no_telp_ortu TEXT NOT NULL,
    email_ortu TEXT NOT NULL,
    tanggal_daftar TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Buat index untuk pencarian lebih cepat
CREATE INDEX idx_pendaftaran_nama ON pendaftaran(nama_lengkap);
CREATE INDEX idx_pendaftaran_email ON pendaftaran(email_ortu);
CREATE INDEX idx_pendaftaran_tanggal ON pendaftaran(tanggal_daftar);

-- Enable Row Level Security (RLS)
ALTER TABLE pendaftaran ENABLE ROW LEVEL SECURITY;

-- Policy untuk insert (public bisa insert)
CREATE POLICY "Enable insert for all users" ON pendaftaran
    FOR INSERT
    WITH CHECK (true);

-- Policy untuk select (hanya authenticated users yang bisa lihat)
CREATE POLICY "Enable read access for authenticated users only" ON pendaftaran
    FOR SELECT
    USING (auth.role() = 'authenticated');

-- Policy untuk update (hanya authenticated users yang bisa update)
CREATE POLICY "Enable update for authenticated users only" ON pendaftaran
    FOR UPDATE
    USING (auth.role() = 'authenticated');

-- Policy untuk delete (hanya authenticated users yang bisa delete)
CREATE POLICY "Enable delete for authenticated users only" ON pendaftaran
    FOR DELETE
    USING (auth.role() = 'authenticated');

-- Komentar untuk dokumentasi
COMMENT ON TABLE pendaftaran IS 'Tabel untuk menyimpan data pendaftaran siswa baru SMP Integral Hidayatullah Kebumen';
COMMENT ON COLUMN pendaftaran.id IS 'ID unik untuk setiap pendaftaran';
COMMENT ON COLUMN pendaftaran.nama_lengkap IS 'Nama lengkap calon siswa';
COMMENT ON COLUMN pendaftaran.tempat_lahir IS 'Tempat lahir calon siswa';
COMMENT ON COLUMN pendaftaran.tanggal_lahir IS 'Tanggal lahir calon siswa';
COMMENT ON COLUMN pendaftaran.jenis_kelamin IS 'Jenis kelamin: Laki-laki atau Perempuan';
COMMENT ON COLUMN pendaftaran.agama IS 'Agama calon siswa';
COMMENT ON COLUMN pendaftaran.alamat IS 'Alamat lengkap calon siswa';
COMMENT ON COLUMN pendaftaran.asal_sekolah IS 'Nama sekolah asal (SD)';
COMMENT ON COLUMN pendaftaran.no_telp_siswa IS 'Nomor telepon calon siswa (opsional)';
COMMENT ON COLUMN pendaftaran.nama_ayah IS 'Nama lengkap ayah';
COMMENT ON COLUMN pendaftaran.nama_ibu IS 'Nama lengkap ibu';
COMMENT ON COLUMN pendaftaran.pekerjaan_ayah IS 'Pekerjaan ayah';
COMMENT ON COLUMN pendaftaran.pekerjaan_ibu IS 'Pekerjaan ibu';
COMMENT ON COLUMN pendaftaran.no_telp_ortu IS 'Nomor telepon orang tua/wali';
COMMENT ON COLUMN pendaftaran.email_ortu IS 'Email orang tua/wali';
COMMENT ON COLUMN pendaftaran.tanggal_daftar IS 'Tanggal dan waktu pendaftaran dilakukan';
COMMENT ON COLUMN pendaftaran.created_at IS 'Timestamp otomatis saat record dibuat';
