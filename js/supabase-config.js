// Supabase Configuration
// Ganti dengan kredensial Supabase Anda
const SUPABASE_URL = 'https://lbsxaalurcayltytrujn.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxic3hhYWx1cmNheWx0eXRydWpuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE5NjQ2NjMsImV4cCI6MjA4NzU0MDY2M30.xW22nRvG-g_Ph8idZpkGaqAsG3SnKNL_SAnsQ_9-EMU'


// Initialize Supabase client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Export untuk digunakan di file lain
window.supabaseClient = supabase;
