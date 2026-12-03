"use client";

import type { AuthRole } from "@/types";

const SESSION_KEY = "studyai.demo-session";

export interface DemoSession {
  role: AuthRole;
  email: string;
  signedInAt: string;
}

/**
 * A browser-only demonstration session. This is NOT authentication: it stores
 * a flag in localStorage and exists only so navigation feels complete in the
 * Phase 1 demo. Real authentication is handled by Supabase when configured.
 */
export function markDemoSession(role: AuthRole, email: string) {
  if (typeof window === "undefined") return;
  const session: DemoSession = { role, email, signedInAt: new Date().toISOString() };
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function getDemoSession(): DemoSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as DemoSession) : null;
  } catch {
    return null;
  }
}

export function clearDemoSession() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(SESSION_KEY);
}
