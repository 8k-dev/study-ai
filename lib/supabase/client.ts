"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { isSupabaseConfigured, supabaseConfig } from "./config";

/**
 * Returns a Supabase browser client, or null when Supabase has not been
 * configured. Callers must handle the null case (demo mode).
 */
export function getSupabaseBrowserClient(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;

  return createBrowserClient(supabaseConfig.url, supabaseConfig.anonKey);
}
