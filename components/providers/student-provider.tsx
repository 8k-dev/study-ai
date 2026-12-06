"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useI18n } from "@/lib/i18n";
import { getDemoStudent } from "@/lib/demo-data";
import { profileToStudent, type ProfileRow } from "@/lib/auth/profile";
import type { Student } from "@/types";

const STUDENT_KEY = "studyai.student-profile";

interface StudentContextValue {
  student: Student;
  updateStudent: (updates: Partial<Student>) => Promise<{ savedToCloud: boolean; error?: string }>;
  resetStudent: () => void;
  hydrated: boolean;
  cloudSync: boolean;
}

const StudentContext = createContext<StudentContextValue | null>(null);

function readStoredStudent(base: Student): Student | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STUDENT_KEY);
    if (!raw) return null;
    return { ...base, ...(JSON.parse(raw) as Partial<Student>) };
  } catch {
    return null;
  }
}

export function StudentProvider({ children }: { children: ReactNode }) {
  const { lang } = useI18n();
  const base = useMemo(() => getDemoStudent(lang), [lang]);
  const [student, setStudent] = useState<Student>(base);
  const [hydrated, setHydrated] = useState(false);
  const [cloudSync, setCloudSync] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      // Try Supabase profile first when configured.
      try {
        const res = await fetch("/api/profile", { cache: "no-store" });
        if (res.ok) {
          const json = (await res.json()) as { profile?: ProfileRow | null; configured?: boolean; authenticated?: boolean };
          if (!cancelled && json.configured && json.authenticated) {
            setCloudSync(true);
            if (json.profile) {
              setStudent(profileToStudent(json.profile, base));
              setHydrated(true);
              return;
            }
            // configured but no profile row yet - keep local/demo and still mark hydrated
          }
        }
      } catch {
        // Fall through to demo/localStorage.
      }

      const stored = readStoredStudent(base);
      if (!cancelled) {
        if (stored) setStudent(stored);
        setHydrated(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [base]);

  const persist = useCallback((next: Student) => {
    try {
      window.localStorage.setItem(STUDENT_KEY, JSON.stringify(next));
    } catch {
      // localStorage may be unavailable (private mode). State still works.
    }
  }, []);

  const updateStudent = useCallback(
    async (updates: Partial<Student>) => {
      let nextValue: Student | null = null;
      setStudent((current) => {
        nextValue = { ...current, ...updates };
        persist(nextValue);
        return nextValue;
      });

      try {
        const res = await fetch("/api/profile", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updates),
        });
        const json = (await res.json().catch(() => ({}))) as { configured?: boolean; error?: string; profile?: ProfileRow | null };
        if (!res.ok) {
          if (res.status === 401) return { savedToCloud: false };
          return { savedToCloud: false, error: json.error || "Failed to save" };
        }
        if (json.configured && json.profile) {
          setCloudSync(true);
          // Sync back any server-normalized values.
          setStudent((current) => profileToStudent(json.profile as ProfileRow, current));
          return { savedToCloud: true };
        }
        return { savedToCloud: false };
      } catch {
        return { savedToCloud: false, error: "Network error" };
      }
    },
    [persist],
  );

  const resetStudent = useCallback(() => {
    setStudent(base);
    try {
      window.localStorage.removeItem(STUDENT_KEY);
    } catch {
      // no-op
    }
  }, [base]);

  const value = useMemo(
    () => ({ student, updateStudent, resetStudent, hydrated, cloudSync }),
    [student, updateStudent, resetStudent, hydrated, cloudSync],
  );

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>;
}

export function useStudent() {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error("useStudent must be used within a StudentProvider");
  }
  return context;
}
