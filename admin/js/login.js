// Admin Login Handler
const loginForm = document.getElementById('loginForm');
const alertContainer = document.getElementById('alertContainer');

// Check if already logged in
checkAuth();

async function checkAuth() {
    const { data: { session } } = await window.supabaseClient.auth.getSession();
    if (session) {
        window.location.href = 'dashboard.html';
    }
}

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    try {
        const { data, error } = await window.supabaseClient.auth.signInWithPassword({
            email: email,
            password: password
        });
        
        if (error) throw error;
        
        // Success
        showAlert('Login berhasil! Mengalihkan...', 'success');
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
        
    } catch (error) {
        console.error('Login error:', error);
        
        // Show detailed error message
        let errorMessage = 'Login gagal! ';
        if (error.message.includes('Invalid login credentials')) {
            errorMessage += 'Email atau password salah.';
        } else if (error.message.includes('Email not confirmed')) {
            errorMessage += 'Email belum dikonfirmasi. Cek inbox email Anda.';
        } else if (error.message.includes('Invalid API key')) {
            errorMessage += 'Konfigurasi Supabase salah. Cek js/supabase-config.js';
        } else {
            errorMessage += error.message;
        }
        
        showAlert(errorMessage, 'danger');
    }
});

function showAlert(message, type) {
    alertContainer.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
}
