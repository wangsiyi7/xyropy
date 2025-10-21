import { createBrowserClient } from '@supabase/ssr';

// Supabase 配置
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export function createClient() {
  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}

// 用于服务端
export async function createServerClient() {
  // 待实现：使用 @supabase/ssr 的服务端client
  return createClient();
}
