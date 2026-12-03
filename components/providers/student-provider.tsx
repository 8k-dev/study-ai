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
  updateStudent: (updates: Partial<Student>) => void;
  resetStudent: () => void;
  hydrated: boolean;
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

  useEffect(() => {
    let cancelled = false;
    (async () => {
      // Try Supabase profile first when configured.
      try {
        const res = await fetch("/api/profile", { cache: "no-store" });
        if (res.ok) {
          const json = (await res.json()) as { profile?: ProfileRow | null; configured?: boolean };
          if (!cancelled && json.configured && json.profile) {
            setStudent(profileToStudent(json.profile, base));
            setHydrated(true);
            return;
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
    (updates: Partial<Student>) => {
      setStudent((current) => {
        const next = { ...current, ...updates };
        persist(next);
        // Fire-and-forget persist to Supabase when configured/logged in.
        void fetch("/api/profile", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updates),
        }).catch(() => {});
        return next;
      });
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
    () => ({ student, updateStudent, resetStudent, hydrated }),
    [student, updateStudent, resetStudent, hydrated],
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
