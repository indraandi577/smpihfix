// Admin Dashboard Handler
let allData = [];
let filteredData = [];

// Check authentication - DISABLED FOR TESTING
// checkAuth();

// Load data directly without auth check
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('adminEmail').textContent = 'Admin (No Auth)';
    loadData();
});

async function checkAuth() {
    // COMMENTED OUT FOR TESTING - Uncomment to enable login
    /*
    const { data: { session } } = await window.supabaseClient.auth.getSession();
    if (!session) {
        window.location.href = 'login.html';
        return;
    }
    document.getElementById('adminEmail').textContent = session.user.email;
    loadData();
    */
}

// Load all data
async function loadData() {
    try {
        const { data, error } = await window.supabaseClient
            .from('pendaftaran')
            .select('*')
            .order('tanggal_daftar', { ascending: false });

        if (error) throw error;

        allData = data;
        filteredData = data;
        updateStats();
        renderTable();
        
        document.getElementById('loadingSpinner').style.display = 'none';
        document.getElementById('tableContainer').style.display = 'block';
        
    } catch (error) {
        console.error('Error loading data:', error);
        alert('Gagal memuat data. Silakan refresh halaman.');
    }
}

// Update statistics
function updateStats() {
    const total = allData.length;
    const today = new Date().toISOString().split('T')[0];
    const todayCount = allData.filter(d => d.tanggal_daftar.startsWith(today)).length;
    const lakiLaki = allData.filter(d => d.jenis_kelamin === 'Laki-laki').length;
    const perempuan = allData.filter(d => d.jenis_kelamin === 'Perempuan').length;

    document.getElementById('totalPendaftar').textContent = total;
    document.getElementById('pendaftarHariIni').textContent = todayCount;
    document.getElementById('totalLakiLaki').textContent = lakiLaki;
    document.getElementById('totalPerempuan').textContent = perempuan;
}

// Render table
function renderTable() {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = '';

    if (filteredData.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" class="text-center py-4">Tidak ada data</td></tr>';
        return;
    }

    filteredData.forEach((item, index) => {
        const row = `
            <tr>
                <td>${index + 1}</td>
                <td><strong>${item.nama_lengkap}</strong></td>
                <td>${item.tempat_lahir}, ${formatDate(item.tanggal_lahir)}</td>
                <td><span class="badge ${item.jenis_kelamin === 'Laki-laki' ? 'bg-info' : 'bg-warning'}">${item.jenis_kelamin}</span></td>
                <td>${item.asal_sekolah}</td>
                <td>
                    <small>Ayah: ${item.nama_ayah}<br>
                    Ibu: ${item.nama_ibu}</small>
                </td>
                <td>
                    <small><i class="bi bi-telephone"></i> ${item.no_telp_ortu}<br>
                    <i class="bi bi-envelope"></i> ${item.email_ortu}</small>
                </td>
                <td>${formatDateTime(item.tanggal_daftar)}</td>
                <td>
                    <button class="btn btn-sm btn-primary" onclick="showDetail(${item.id})">
                        <i class="bi bi-eye"></i>
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="deleteData(${item.id})">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// Show detail modal
async function showDetail(id) {
    const item = allData.find(d => d.id === id);
    if (!item) return;

    const content = `
        <div class="row g-3">
            <div class="col-12">
                <h5 class="fw-bold mb-3">Data Calon Siswa</h5>
            </div>
            <div class="col-md-6">
                <label class="text-muted small">Nama Lengkap</label>
                <p class="fw-bold">${item.nama_lengkap}</p>
            </div>
            <div class="col-md-6">
                <label class="text-muted small">Tempat, Tanggal Lahir</label>
                <p class="fw-bold">${item.tempat_lahir}, ${formatDate(item.tanggal_lahir)}</p>
            </div>
            <div class="col-md-6">
                <label class="text-muted small">Jenis Kelamin</label>
                <p class="fw-bold">${item.jenis_kelamin}</p>
            </div>
            <div class="col-md-6">
                <label class="text-muted small">Agama</label>
                <p class="fw-bold">${item.agama}</p>
            </div>
            <div class="col-12">
                <label class="text-muted small">Alamat</label>
                <p class="fw-bold">${item.alamat}</p>
            </div>
            <div class="col-md-6">
                <label class="text-muted small">Asal Sekolah</label>
                <p class="fw-bold">${item.asal_sekolah}</p>
            </div>
            <div class="col-md-6">
                <label class="text-muted small">No. Telepon Siswa</label>
                <p class="fw-bold">${item.no_telp_siswa || '-'}</p>
            </div>
            <div class="col-12 mt-4">
                <h5 class="fw-bold mb-3">Data Orang Tua/Wali</h5>
            </div>
            <div class="col-md-6">
                <label class="text-muted small">Nama Ayah</label>
                <p class="fw-bold">${item.nama_ayah}</p>
            </div>
            <div class="col-md-6">
                <label class="text-muted small">Pekerjaan Ayah</label>
                <p class="fw-bold">${item.pekerjaan_ayah}</p>
            </div>
            <div class="col-md-6">
                <label class="text-muted small">Nama Ibu</label>
                <p class="fw-bold">${item.nama_ibu}</p>
            </div>
            <div class="col-md-6">
                <label class="text-muted small">Pekerjaan Ibu</label>
                <p class="fw-bold">${item.pekerjaan_ibu}</p>
            </div>
            <div class="col-md-6">
                <label class="text-muted small">No. Telepon</label>
                <p class="fw-bold">${item.no_telp_ortu}</p>
            </div>
            <div class="col-md-6">
                <label class="text-muted small">Email</label>
                <p class="fw-bold">${item.email_ortu}</p>
            </div>
            <div class="col-12 mt-4">
                <label class="text-muted small">Tanggal Pendaftaran</label>
                <p class="fw-bold">${formatDateTime(item.tanggal_daftar)}</p>
            </div>
        </div>
    `;

    document.getElementById('detailContent').innerHTML = content;
    const modal = new bootstrap.Modal(document.getElementById('detailModal'));
    modal.show();
}

// Delete data
async function deleteData(id) {
    if (!confirm('Yakin ingin menghapus data ini?')) return;

    try {
        const { error } = await window.supabaseClient
            .from('pendaftaran')
            .delete()
            .eq('id', id);

        if (error) throw error;

        alert('Data berhasil dihapus!');
        refreshData();
    } catch (error) {
        console.error('Error deleting:', error);
        alert('Gagal menghapus data.');
    }
}

// Search functionality
document.getElementById('searchInput').addEventListener('input', (e) => {
    const search = e.target.value.toLowerCase();
    applyFilters();
});

document.getElementById('filterJenisKelamin').addEventListener('change', applyFilters);
document.getElementById('filterTanggal').addEventListener('change', applyFilters);

function applyFilters() {
    const search = document.getElementById('searchInput').value.toLowerCase();
    const jenisKelamin = document.getElementById('filterJenisKelamin').value;
    const tanggal = document.getElementById('filterTanggal').value;

    filteredData = allData.filter(item => {
        const matchSearch = !search || 
            item.nama_lengkap.toLowerCase().includes(search) ||
            item.email_ortu.toLowerCase().includes(search) ||
            item.no_telp_ortu.includes(search);

        const matchGender = !jenisKelamin || item.jenis_kelamin === jenisKelamin;
        const matchDate = !tanggal || item.tanggal_daftar.startsWith(tanggal);

        return matchSearch && matchGender && matchDate;
    });

    renderTable();
}

// Export to Excel (CSV)
function exportToExcel() {
    const csv = convertToCSV(filteredData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `pendaftaran_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function convertToCSV(data) {
    const headers = [
        'No', 'Nama Lengkap', 'Tempat Lahir', 'Tanggal Lahir', 'Jenis Kelamin', 
        'Agama', 'Alamat', 'Asal Sekolah', 'No. Telp Siswa',
        'Nama Ayah', 'Pekerjaan Ayah', 'Nama Ibu', 'Pekerjaan Ibu',
        'No. Telp Ortu', 'Email Ortu', 'Tanggal Daftar'
    ];

    const rows = data.map((item, index) => [
        index + 1,
        item.nama_lengkap,
        item.tempat_lahir,
        item.tanggal_lahir,
        item.jenis_kelamin,
        item.agama,
        item.alamat,
        item.asal_sekolah,
        item.no_telp_siswa || '',
        item.nama_ayah,
        item.pekerjaan_ayah,
        item.nama_ibu,
        item.pekerjaan_ibu,
        item.no_telp_ortu,
        item.email_ortu,
        item.tanggal_daftar
    ]);

    return [headers, ...rows].map(row => row.join(',')).join('\n');
}

// Refresh data
function refreshData() {
    document.getElementById('loadingSpinner').style.display = 'block';
    document.getElementById('tableContainer').style.display = 'none';
    loadData();
}

// Logout
async function logout() {
    if (!confirm('Yakin ingin logout?')) return;
    
    // COMMENTED OUT FOR TESTING
    // await window.supabaseClient.auth.signOut();
    // window.location.href = 'login.html';
    
    alert('Logout disabled untuk testing. Refresh halaman untuk reset.');
    window.location.reload();
}

// Helper functions
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('id-ID', options);
}

function formatDateTime(dateString) {
    const date = new Date(dateString);
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('id-ID', options);
}

function showSection(section) {
    alert(`Fitur ${section} akan segera hadir!`);
}
