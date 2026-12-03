"use client";

import Link from "next/link";
import { ArrowRight, CalendarDays, Flame, GraduationCap, Sparkles } from "lucide-react";
import { useStudent } from "@/components/providers/student-provider";
import { buttonVariants } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { curriculumLabel, gradeLabel } from "@/lib/labels";
import { cn, minutesLabel } from "@/lib/utils";

export function DashboardHero() {
  const { student } = useStudent();
  const { t, lang } = useI18n();
  const remaining = Math.max(0, student.dailyGoalMinutes - student.minutesStudiedToday);

  return (
    <section className="relative overflow-hidden rounded-[26px] border border-border bg-card p-5 shadow-soft sm:p-7">
      <div
        className="pointer-events-none absolute -right-16 -top-24 size-64 rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-1/4 size-48 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
            <Sparkles className="size-3.5" aria-hidden="true" />
            {t("Welcome back", "Καλώς όρισες ξανά")}
          </p>
          <h1 className="mt-2 text-balance font-display text-[26px] font-bold leading-tight tracking-[-0.04em] sm:text-[32px]">
            {t(
              `${student.firstName}, let's make today count.`,
              `${student.firstName}, ας κάνουμε τη σημέρα να μετρήσει.`,
            )}
          </h1>
          <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-muted-foreground sm:text-[13.5px]">
            {remaining > 0
              ? t(
                  `You've studied ${minutesLabel(student.minutesStudiedToday, lang)} today — ${remaining} minutes to reach your daily goal.`,
                  `Έχεις μελετήσει ${minutesLabel(student.minutesStudiedToday, lang)} σήμερα — απομένουν ${remaining} λεπτά για τον ημερήσιο στόχο σου.`,
                )
              : t(
                  `Daily goal reached — ${minutesLabel(student.minutesStudiedToday, lang)} studied today. Beautiful work.`,
                  `Ο ημερήσιος στόχος επιτεύχθηκε — ${minutesLabel(student.minutesStudiedToday, lang)} μελέτης σήμερα. Υπέροχη δουλειά.`,
                )}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/60 px-2.5 py-1 text-[10.5px] font-medium text-muted-foreground">
              <GraduationCap className="size-3" aria-hidden="true" />
              {gradeLabel(student.grade, lang)} · {student.school}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-warning/20 bg-warning-soft px-2.5 py-1 text-[10.5px] font-semibold text-warning">
              <Flame className="size-3" aria-hidden="true" />
              {t(`${student.studyStreak}-day streak`, `${student.studyStreak} ημέρες σερί`)}
            </span>
            <span className="hidden rounded-full border border-border bg-background/60 px-2.5 py-1 text-[10.5px] font-medium capitalize text-muted-foreground sm:inline-flex">
              {curriculumLabel(student.curriculum, lang)}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row">
          <Link
            href="/dashboard/tutor"
            className={buttonVariants({ size: "md", className: "w-full sm:w-auto" })}
          >
            <Sparkles className="size-4" aria-hidden="true" />
            {t("Ask AI Tutor", "Ρώτα τον δάσκαλο AI")}
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/dashboard/planner"
            className={cn(
              buttonVariants({ variant: "outline", size: "md" }),
              "w-full sm:w-auto",
            )}
          >
            <CalendarDays className="size-4" aria-hidden="true" />
            {t("View planner", "Δες το πρόγραμμα")}
          </Link>
        </div>
      </div>
    </section>
  );
}
