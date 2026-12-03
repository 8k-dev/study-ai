"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useStudent } from "@/components/providers/student-provider";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { getWeeklyStudy } from "@/lib/demo-data";
import { useI18n } from "@/lib/i18n";
import { clamp, minutesLabel } from "@/lib/utils";

export function WeeklyProgress() {
  const { student } = useStudent();
  const { t, lang } = useI18n();
  const weeklyStudy = getWeeklyStudy(lang);
  const total = weeklyStudy.reduce((sum, day) => sum + day.minutes, 0);
  const max = Math.max(...weeklyStudy.map((day) => day.minutes), student.dailyGoalMinutes);
  const goalPercent = clamp((total / student.weeklyGoalMinutes) * 100);

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle>{t("Study progress", "Πρόοδος μελέτης")}</CardTitle>
            <CardDescription>
              {t(
                `This week · ${minutesLabel(total, lang)} studied`,
                `Αυτή την εβδομάδα · ${minutesLabel(total, lang)} μελέτης`,
              )}
            </CardDescription>
          </div>
          <Badge variant="success">
            {t(`${Math.round(goalPercent)}% of goal`, `${Math.round(goalPercent)}% του στόχου`)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div
          className="flex h-36 items-end gap-2"
          role="img"
          aria-label={t(
            `Weekly study time: ${weeklyStudy.map((day) => `${day.day} ${day.minutes} minutes`).join(", ")}`,
            `Εβδομαδιαίος χρόνος μελέτης: ${weeklyStudy.map((day) => `${day.day} ${minutesLabel(day.minutes, lang)}`).join(", ")}`,
          )}
        >
          {weeklyStudy.map((day, index) => {
            const isToday = index === 2;
            return (
              <div key={day.day} className="group flex h-full flex-1 flex-col items-center justify-end gap-2">
                <div className="relative flex w-full flex-1 items-end">
                  <div
                    className="w-full rounded-[7px] bg-muted transition-all duration-500 group-hover:opacity-90"
                    style={{ height: `${(day.minutes / max) * 100}%` }}
                  >
                    <div
                      className={
                        isToday
                          ? "h-full w-full rounded-[7px] bg-gradient-to-t from-primary to-[#5E5CE6]"
                          : "h-full w-full rounded-[7px] bg-foreground/15 dark:bg-white/20"
                      }
                    />
                  </div>
                  <span className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-1.5 py-0.5 text-[9px] font-medium text-background opacity-0 transition-opacity group-hover:opacity-100">
                    {minutesLabel(day.minutes, lang)}
                  </span>
                </div>
                <span
                  className={
                    isToday
                      ? "text-[10px] font-bold text-primary"
                      : "text-[10px] font-medium text-muted-foreground"
                  }
                >
                  {day.day}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-5 border-t border-border pt-4">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-muted-foreground">{t("Weekly goal", "Εβδομαδιαίος στόχος")}</span>
            <span className="font-semibold">
              {minutesLabel(total, lang)} / {minutesLabel(student.weeklyGoalMinutes, lang)}
            </span>
          </div>
          <Progress
            value={goalPercent}
            className="mt-2 h-1.5"
            label={t("Weekly study goal", "Εβδομαδιαίος στόχος μελέτης")}
          />
          <Link
            href="/dashboard/settings"
            className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline"
          >
            {t("Adjust your goals", "Προσαρμογή στόχων")}
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
