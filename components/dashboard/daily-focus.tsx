"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Target } from "lucide-react";
import { useStudent } from "@/components/providers/student-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProgressRing } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/switch";
import { useI18n } from "@/lib/i18n";
import { cn, minutesLabel } from "@/lib/utils";

export function DailyFocus() {
  const { student } = useStudent();
  const { t, lang } = useI18n();
  const [completed, setCompleted] = useState<string[]>(["goal-2"]);
  const percent = Math.round(
    Math.min(100, (student.minutesStudiedToday / student.dailyGoalMinutes) * 100),
  );
  const remaining = Math.max(0, student.dailyGoalMinutes - student.minutesStudiedToday);

  const goals = [
    {
      id: "goal-1",
      label: t("Review maths notes", "Επανάληψη σημειώσεων Μαθηματικών"),
      detail: t("15 min · Algebra", "15 λεπτά · Άλγεβρα"),
      href: "/dashboard/tutor",
    },
    {
      id: "goal-2",
      label: t("Complete 10 flashcards", "Ολοκλήρωσε 10 κάρτες μνήμης"),
      detail: t("Cell biology deck", "Τράπουλα κυτταρικής βιολογίας"),
      href: "/dashboard/flashcards",
    },
    {
      id: "goal-3",
      label: t("Physics lab report", "Αναφορά εργαστηρίου Φυσικής"),
      detail: t("Due tomorrow", "Για αύριο"),
      href: "/dashboard/homework",
    },
  ];

  function toggle(id: string, value: boolean) {
    setCompleted((current) => (value ? [...current, id] : current.filter((item) => item !== id)));
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2">
            <Target className="size-4 text-primary" aria-hidden="true" />
            {t("Daily focus", "Ημερήσιος στόχος")}
          </CardTitle>
          <Link href="/dashboard/settings" className="text-[10.5px] font-medium text-primary hover:underline">
            {t("Edit goals", "Επεξεργασία στόχων")}
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
          <ProgressRing value={percent} size={100} strokeWidth={8} label={t("Daily study goal", "Ημερήσιος στόχος μελέτης")}>
            <span className="font-display text-lg font-bold tracking-tight">{percent}%</span>
            <span className="text-[9px] text-muted-foreground">{t("of goal", "του στόχου")}</span>
          </ProgressRing>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold">
              {remaining > 0
                ? t(`${remaining} minutes left`, `Απομένουν ${remaining} λεπτά`)
                : t("Goal complete", "Ο στόχος επιτεύχθηκε")}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
              {t(
                `${minutesLabel(student.minutesStudiedToday, lang)} of ${minutesLabel(student.dailyGoalMinutes, lang)} studied today.`,
                `${minutesLabel(student.minutesStudiedToday, lang)} από ${minutesLabel(student.dailyGoalMinutes, lang)} μελέτης σήμερα.`,
              )}
            </p>
            <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-warning-soft px-2 py-0.5 text-[9.5px] font-semibold text-warning">
              🔥 {t(`${student.studyStreak}-day streak`, `${student.studyStreak} ημέρες σερί`)}
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-1 border-t border-border pt-4">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            {t("Today's checklist", "Η λίστα της ημέρας")}
          </p>
          {goals.map((goal) => {
            const done = completed.includes(goal.id);
            return (
              <div key={goal.id} className="group flex items-center gap-2.5 rounded-lg px-1 py-1.5 transition-colors hover:bg-muted/50">
                <Checkbox
                  id={goal.id}
                  checked={done}
                  onCheckedChange={(value) => toggle(goal.id, value)}
                  label={t(`Mark ${goal.label} as complete`, `Σήμανση «${goal.label}» ως ολοκληρωμένο`)}
                />
                <Link href={goal.href} className="min-w-0 flex-1">
                  <span className={cn("block text-[11.5px] font-medium", done && "text-muted-foreground line-through")}>
                    {goal.label}
                  </span>
                  <span className="block text-[9.5px] text-muted-foreground">{goal.detail}</span>
                </Link>
                {done ? (
                  <CheckCircle2 className="size-3.5 text-success" aria-hidden="true" />
                ) : (
                  <ArrowUpRight className="size-3 text-muted-foreground/30 transition-colors group-hover:text-primary" aria-hidden="true" />
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
