"use client";

import { Clock3, Flame, Layers, Target, TrendingUp } from "lucide-react";
import { useStudent } from "@/components/providers/student-provider";
import { useI18n } from "@/lib/i18n";
import { minutesLabel } from "@/lib/utils";

export function StatsRow() {
  const { student } = useStudent();
  const { t, lang } = useI18n();

  const stats = [
    {
      label: t("Study streak", "Σερί μελέτης"),
      value: t(`${student.studyStreak} days`, `${student.studyStreak} ημέρες`),
      trend: t("Personal best", "Προσωπικό ρεκόρ"),
      icon: Flame,
      tone: "bg-warning-soft text-warning",
      trendTone: "text-warning",
    },
    {
      label: t("Today's study", "Μελέτη σήμερα"),
      value: minutesLabel(student.minutesStudiedToday, lang),
      trend: t(
        `of ${minutesLabel(student.dailyGoalMinutes, lang)} goal`,
        `από στόχο ${minutesLabel(student.dailyGoalMinutes, lang)}`,
      ),
      icon: Clock3,
      tone: "bg-primary-soft text-primary",
      trendTone: "text-muted-foreground",
    },
    {
      label: t("Quiz average", "Μέσος όρος κουίζ"),
      value: "84%",
      trend: t("+4% this month", "+4% αυτόν τον μήνα"),
      icon: Target,
      tone: "bg-success-soft text-success",
      trendTone: "text-success",
    },
    {
      label: t("Cards reviewed", "Κάρτες σε επανάληψη"),
      value: "126",
      trend: t("8-day streak", "8 ημέρες σερί"),
      icon: Layers,
      tone: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
      trendTone: "text-muted-foreground",
    },
  ];

  return (
    <section
      aria-label={t("Study stats", "Στατιστικά μελέτης")}
      className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-border bg-card p-3.5 shadow-soft sm:p-4"
        >
          <div className="flex items-center justify-between">
            <span className={`grid size-8 place-items-center rounded-[10px] ${stat.tone}`}>
              <stat.icon className="size-4" aria-hidden="true" />
            </span>
            <TrendingUp className="size-3.5 text-muted-foreground/40" aria-hidden="true" />
          </div>
          <p className="mt-3 text-[10.5px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
            {stat.label}
          </p>
          <p className="mt-0.5 font-display text-[19px] font-bold tracking-[-0.03em] sm:text-[21px]">
            {stat.value}
          </p>
          <p className={`mt-0.5 truncate text-[10.5px] font-medium ${stat.trendTone}`}>
            {stat.trend}
          </p>
        </div>
      ))}
    </section>
  );
}
