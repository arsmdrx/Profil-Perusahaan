// Pastikan library Supabase sudah ter-load dari CDN
const SUPABASE_URL = "https://ktfctyarxubkllmgtzcz.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt0ZmN0eWFyeHVia2xsbWd0emN6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg0Mjk5NTIsImV4cCI6MjA5NDAwNTk1Mn0.P7Ns1kq5LWe7DgsADToCiZ3drUyaXCDE51ZEPCw3Lz4";

// Kita simpan ke window.supabaseClient agar bisa diakses dari file HTML mana pun
if (typeof window.supabase !== 'undefined') {
    window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
} else {
    console.error("Library Supabase gagal dimuat. Pastikan koneksi internet aktif atau CDN benar.");
}