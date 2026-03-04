// Registration Form Handler with Supabase
const registrationForm = document.getElementById('registrationForm');

if (registrationForm) {
    registrationForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            nama_lengkap: document.getElementById('namaLengkap').value,
            tempat_lahir: document.getElementById('tempatLahir').value,
            tanggal_lahir: document.getElementById('tanggalLahir').value,
            jenis_kelamin: document.getElementById('jenisKelamin').value,
            agama: document.getElementById('agama').value,
            alamat: document.getElementById('alamat').value,
            asal_sekolah: document.getElementById('asalSekolah').value,
            no_telp_siswa: document.getElementById('noTelpSiswa').value,
            nama_ayah: document.getElementById('namaAyah').value,
            nama_ibu: document.getElementById('namaIbu').value,
            pekerjaan_ayah: document.getElementById('pekerjaanAyah').value,
            pekerjaan_ibu: document.getElementById('pekerjaanIbu').value,
            no_telp_ortu: document.getElementById('noTelpOrtu').value,
            email_ortu: document.getElementById('emailOrtu').value,
            tanggal_daftar: new Date().toISOString()
        };

        try {
            // Insert data ke Supabase
            const { data, error } = await window.supabaseClient
                .from('pendaftaran')
                .insert([formData]);

            if (error) throw error;

            // Success
            alert('🎉 Pendaftaran berhasil! Terima kasih telah mendaftar. Tim kami akan segera menghubungi Anda.');
            registrationForm.reset();
            
        } catch (error) {
            console.error('Error:', error);
            alert('Maaf, terjadi kesalahan. Silakan coba lagi atau hubungi admin.');
        }
    });
}
