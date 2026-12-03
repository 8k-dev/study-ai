"use client";

import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();

  const columns = [
    {
      title: t("Study tools", "Εργαλεία μελέτης"),
      links: [
        { label: t("AI Tutor", "Δάσκαλος AI"), href: "/dashboard/tutor" },
        { label: t("Homework Helper", "Βοήθεια για τις εργασίες"), href: "/dashboard/homework" },
        { label: t("Quiz Generator", "Δημιουργία κουίζ"), href: "/dashboard/quiz" },
        { label: t("Lesson Summariser", "Σύνοψη μαθήματος"), href: "/dashboard/summariser" },
        { label: t("Flashcards", "Κάρτες μνήμης"), href: "/dashboard/flashcards" },
        { label: t("Study Planner", "Πρόγραμμα μελέτης"), href: "/dashboard/planner" },
      ],
    },
    {
      title: t("Get started", "Ξεκίνα"),
      links: [
        { label: t("Student login", "Σύνδεση μαθητή"), href: "/login" },
        { label: t("School access code", "Κωδικός σχολείου"), href: "/login/school" },
        { label: t("Student invitation", "Πρόσκληση μαθητή"), href: "/register" },
        { label: t("Teacher login", "Σύνδεση εκπαιδευτικού"), href: "/login/teacher" },
        { label: t("Administrator login", "Σύνδεση διαχειριστή"), href: "/login/admin" },
      ],
    },
    {
      title: t("Schools", "Σχολεία"),
      links: [
        { label: t("Why StudyAI", "Γιατί StudyAI"), href: "#schools" },
        { label: t("Free student access", "Δωρεάν πρόσβαση μαθητών"), href: "#free" },
        {
          label: t("Request a demo", "Ζητήστε επίδειξη"),
          href: "mailto:schools@studyai.app?subject=StudyAI%20school%20demo",
        },
        { label: "help@studyai.app", href: "mailto:help@studyai.app" },
      ],
    },
  ];

  return (
    <footer className="border-t border-border bg-card/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Logo size="md" />
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
              {t(
                "Your Personal AI Learning Assistant. A calmer, more personal way for students to study — built with schools.",
                "Ο προσωπικός σου βοηθός μάθησης με AI. Ένας πιο ήρεμος, πιο προσωπικός τρόπος για τους μαθητές να μελετούν — φτιαγμένος μαζί με τα σχολεία.",
              )}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-[10px] font-medium text-muted-foreground">
              <span className="size-1.5 rounded-full bg-warning" aria-hidden="true" />
              {t("Phase 1 demonstration build", "Δοκιμαστική έκδοση Φάσης 1")}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {column.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[12.5px] text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 StudyAI. {t("All rights reserved.", "Με επιφύλαξη παντός δικαιώματος.")}</p>
          <p className="max-w-xl leading-relaxed sm:text-right">
            {t(
              "AI features display clearly labelled sample content in this build. Authentication is a frontend demonstration until Supabase is configured.",
              "Οι λειτουργίες AI εμφανίζουν ξεκάθαρα επισημασμένο δείγμα περιεχομένου σε αυτή την έκδοση. Η ταυτοποίηση είναι επίδειξη frontend μέχρι να ρυθμιστεί το Supabase.",
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
