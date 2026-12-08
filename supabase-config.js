/**
 * Supabase Client Configuration
 * Kết nối dự án Supabase cho ứng dụng Love Story (Hiếu & Linh)
 */

const SUPABASE_URL = 'https://ywqtjykbiwenaxgvuwid.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_G8Zwjpvw-R9da-P4ANGYuA_tX1H-JF_';

// Khởi tạo Supabase Client
let supabaseClient = null;

if (typeof supabase !== 'undefined' && SUPABASE_URL && SUPABASE_ANON_KEY) {
  try {
    supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    window.supabaseClient = supabaseClient;
    console.log('✨ [Supabase] Kết nối database thành công!');
  } catch (err) {
    console.error('⚠️ [Supabase] Lỗi khởi tạo Supabase client:', err);
  }
} else {
  console.warn('⚠️ [Supabase] Thư viện @supabase/supabase-js chưa sẵn sàng hoặc thiếu key.');
}
window.supabaseClient = supabaseClient;

