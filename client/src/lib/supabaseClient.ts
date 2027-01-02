/**
 * عميل Supabase المركزي للمشروع
 * يقرأ الإعدادات من متغيرات البيئة VITE_SUPABASE_URL و VITE_SUPABASE_ANON_KEY
 * أو من window.__SUPABASE_CONFIG__ إن حُقنت وقت التشغيل.
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

declare global {
  interface Window {
    __SUPABASE_CONFIG__?: { url: string; anonKey: string };
  }
}

function resolveConfig(): { url: string; anonKey: string } {
  const injected =
    typeof window !== "undefined" ? window.__SUPABASE_CONFIG__ : undefined;
  const url =
    injected?.url ||
    (import.meta.env.VITE_SUPABASE_URL as string | undefined) ||
    "";
  const anonKey =
    injected?.anonKey ||
    (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ||
    "";
  return { url, anonKey };
}

let client: SupabaseClient | null = null;

/** يعيد عميل Supabase المشترك (يُنشأ مرة واحدة). */
export function getSupabase(): SupabaseClient {
  if (!client) {
    const { url, anonKey } = resolveConfig();
    if (!url || !anonKey) {
      throw new Error(
        "Supabase config missing: set VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY or window.__SUPABASE_CONFIG__",
      );
    }
    client = createClient(url, anonKey);
  }
  return client;
}

/** عميل جاهز للاستيراد المباشر (lazy عبر getter). */
export const supabase: SupabaseClient = new Proxy({} as SupabaseClient, {
  get(_t, prop: string) {
    return (getSupabase() as unknown as Record<string, unknown>)[prop];
  },
});