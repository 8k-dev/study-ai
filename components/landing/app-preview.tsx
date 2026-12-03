"use client";

import {
  BookOpen,
  CalendarDays,
  Flame,
  LayoutDashboard,
  MessageSquareText,
  Settings,
  Sparkles,
  Trophy,
} from "lucide-react";
import { LogoMark } from "@/components/brand/logo";
import { ProgressRing } from "@/components/ui/progress";
import { useI18n } from "@/lib/i18n";
import { gradeLabel } from "@/lib/labels";

const bars = [42, 68, 36, 88, 58, 100, 30];

export function AppPreview() {
  const { t, lang } = useI18n();

  const days = lang === "el" ? ["Δ", "Τ", "Τ", "Π", "Π", "Σ", "Κ"] : ["M", "T", "W", "T", "F", "S", "S"];

  return (
    <div className="relative mx-auto w-full max-w-5xl">
      <div
        className="absolute -inset-x-10 -top-8 bottom-10 -z-10 rounded-[48px] bg-gradient-to-b from-primary/12 via-accent/8 to-transparent blur-2xl"
        aria-hidden="true"
      />

      <div
        role="img"
        aria-label={t(
          "Preview of the StudyAI student dashboard showing study progress, quick actions and upcoming work",
          "Προεπισκόπηση του πίνακα ελέγχου του StudyAI για μαθητές, με την πρόοδο μελέτης, τις γρήγορες ενέργειες και τις επόμενες εργασίες",
        )}
        className="relative overflow-hidden rounded-[26px] border border-border/80 bg-card shadow-lift"
      >
        <div className="flex h-11 items-center gap-2 border-b border-border bg-muted/50 px-4">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="mx-auto flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-[10px] font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
            studyai.app/dashboard
          </div>
          <span className="hidden text-[10px] font-medium text-muted-foreground sm:block">
            {t("Live preview", "Ζωντανή προεπισκόπηση")}
          </span>
        </div>

        <div className="grid md:grid-cols-[190px_1fr]">
          <aside className="hidden flex-col gap-1 border-r border-border bg-muted/25 p-3 md:flex">
            <div className="mb-4 flex items-center gap-2 px-2 pt-1">
              <LogoMark className="size-6 rounded-[8px]" />
              <span className="font-display text-[13px] font-bold tracking-tight">
                Study<span className="text-primary">AI</span>
              </span>
            </div>
            {[
              { icon: LayoutDashboard, label: t("Home", "Αρχική"), active: true },
              { icon: MessageSquareText, label: t("AI Tutor", "Δάσκαλος AI") },
              { icon: BookOpen, label: t("Homework", "Εργασίες") },
              { icon: Sparkles, label: t("Quiz Generator", "Δημιουργία κουίζ") },
              { icon: CalendarDays, label: t("Planner", "Πρόγραμμα") },
              { icon: Settings, label: t("Settings", "Ρυθμίσεις") },
            ].map(({ icon: Icon, label, active }) => (
              <div
                key={label}
                className={
                  active
                    ? "flex items-center gap-2.5 rounded-lg bg-card px-2.5 py-2 text-[11px] font-semibold text-foreground shadow-soft"
                    : "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[11px] font-medium text-muted-foreground"
                }
              >
                <Icon className="size-3.5" aria-hidden="true" />
                {label}
              </div>
            ))}
            <div className="mt-auto rounded-xl border border-primary/15 bg-primary-soft p-2.5">
              <p className="text-[10px] font-semibold text-foreground">
                {t("Daily goal", "Ημερήσιος στόχος")}
              </p>
              <p className="mt-0.5 text-[9px] text-muted-foreground">
                {t("62 of 90 minutes", "62 από 90 λεπτά")}
              </p>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-card">
                <div className="h-full w-[69%] rounded-full bg-primary" />
              </div>
            </div>
          </aside>

          <div className="min-w-0 p-4 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  {t("Wednesday, 2 December", "Τετάρτη, 2 Δεκεμβρίου")}
                </p>
                <p className="mt-1 font-display text-[19px] font-bold tracking-[-0.03em] sm:text-[22px]">
                  {t("Good morning, Nikos", "Καλημέρα, Νίκο")}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {gradeLabel("Lykeio B", lang)} · Aegean Academy
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-warning-soft px-2.5 py-1 text-[10px] font-semibold text-warning">
                  <Flame className="size-3" aria-hidden="true" />{" "}
                  {t("12-day streak", "Σερί 12 ημερών")}
                </span>
                <span className="grid size-7 place-items-center rounded-full bg-gradient-to-br from-[#0A84FF] to-[#5E5CE6] text-[9px] font-bold text-white">
                  NP
                </span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {[
                {
                  label: t("Study time", "Χρόνος μελέτης"),
                  value: t("1h 2m", "1ω 2λ"),
                  detail: t("+18% this week", "+18% αυτή την εβδομάδα"),
                },
                {
                  label: t("Quiz average", "Μέσος όρος κουίζ"),
                  value: "84%",
                  detail: t("12 quizzes", "12 κουίζ"),
                },
                {
                  label: t("Cards reviewed", "Κάρτες που είδες"),
                  value: "126",
                  detail: t("8-day streak", "Σερί 8 ημερών"),
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-background/50 p-2.5 sm:p-3"
                >
                  <p className="text-[9px] font-medium text-muted-foreground sm:text-[10px]">
                    {stat.label}
                  </p>
                  <p className="mt-1 font-display text-sm font-bold tracking-tight sm:text-base">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 hidden text-[9px] text-success sm:block">{stat.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-[1.55fr_1fr]">
              <div className="rounded-xl border border-border bg-background/40 p-3.5">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold">{t("This week", "Αυτή η εβδομάδα")}</p>
                  <p className="text-[9px] font-medium text-muted-foreground">
                    {t("420 min goal", "Στόχος 420 λεπτών")}
                  </p>
                </div>
                <div className="mt-3 flex h-24 items-end gap-2 sm:gap-3">
                  {bars.map((height, index) => (
                    <div key={index} className="flex flex-1 flex-col items-center gap-1.5">
                      <div className="flex h-full w-full items-end overflow-hidden rounded-[5px] bg-muted">
                        <div
                          className="w-full rounded-[5px] bg-gradient-to-t from-primary to-[#5E5CE6]"
                          style={{ height: `${height}%` }}
                        />
                      </div>
                      <span className="text-[8px] font-medium text-muted-foreground">
                        {days[index]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-border bg-background/40 p-3">
                <ProgressRing
                  value={69}
                  size={72}
                  strokeWidth={7}
                  label={t("Daily goal", "Ημερήσιος στόχος")}
                >
                  <span className="font-display text-sm font-bold">69%</span>
                </ProgressRing>
                <div>
                  <p className="text-[11px] font-semibold">
                    {t("Daily goal", "Ημερήσιος στόχος")}
                  </p>
                  <p className="mt-1 text-[9px] leading-relaxed text-muted-foreground">
                    {t("28 minutes left", "Σου μένουν 28 λεπτά")}
                    <br />
                    {t("to reach your goal.", "για να φτάσεις στον στόχο σου.")}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                { label: t("AI Tutor", "Δάσκαλος AI"), icon: MessageSquareText },
                { label: t("Quiz", "Κουίζ"), icon: Sparkles },
                { label: t("Flashcards", "Κάρτες μνήμης"), icon: BookOpen },
                { label: t("Planner", "Πρόγραμμα"), icon: CalendarDays },
              ].map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-2 py-2 text-[9px] font-semibold shadow-soft"
                >
                  <Icon className="size-3 text-primary" aria-hidden="true" />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className="animate-float absolute -left-4 top-28 hidden items-center gap-2.5 rounded-2xl border border-border bg-card px-3.5 py-3 shadow-lift lg:flex xl:-left-14"
        aria-hidden="true"
      >
        <span className="grid size-9 place-items-center rounded-xl bg-warning-soft text-warning">
          <Flame className="size-4" />
        </span>
        <div>
          <p className="text-[10px] font-medium text-muted-foreground">
            {t("Study streak", "Σερί μελέτης")}
          </p>
          <p className="text-[13px] font-bold">{t("12 days in a row", "12 ημέρες στη σειρά")}</p>
        </div>
      </div>

      <div
        className="animate-float absolute -right-3 bottom-24 hidden items-center gap-2.5 rounded-2xl border border-border bg-card px-3.5 py-3 shadow-lift lg:flex xl:-right-12"
        style={{ animationDelay: "1.4s" }}
        aria-hidden="true"
      >
        <span className="grid size-9 place-items-center rounded-xl bg-success-soft text-success">
          <Trophy className="size-4" />
        </span>
        <div>
          <p className="text-[10px] font-medium text-muted-foreground">
            {t("Quiz average", "Μέσος όρος κουίζ")}
          </p>
          <p className="text-[13px] font-bold">
            {t("84% · improving", "84% · βελτιώνεται")}
          </p>
        </div>
      </div>
    </div>
  );
}
