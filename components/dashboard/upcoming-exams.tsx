"use client";

import Link from "next/link";
import { ArrowRight, CalendarClock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useI18n } from "@/lib/i18n";
import type { Exam } from "@/types";

export function UpcomingExams({ exams }: { exams: Exam[] }) {
  const { t, lang } = useI18n();
  const months =
    lang === "el"
      ? ["Ιαν", "Φεβ", "Μαρ", "Απρ", "Μαΐ", "Ιουν", "Ιουλ", "Αυγ", "Σεπ", "Οκτ", "Νοε", "Δεκ"]
      : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="flex items-center gap-2">
              <CalendarClock className="size-4 text-primary" aria-hidden="true" />
              {t("Upcoming exams", "Επερχόμενα διαγωνίσματα")}
            </CardTitle>
            <CardDescription>{t("Next 3 weeks", "Επόμενες 3 εβδομάδες")}</CardDescription>
          </div>
          <Badge variant="primary">{exams.length}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        {exams.map((exam) => {
          const date = new Date(`${exam.date}T00:00:00Z`);
          const urgent = exam.daysToStudy <= 7;
          return (
            <Link
              key={exam.id}
              href="/dashboard/planner"
              className="flex items-center gap-3 rounded-xl border border-transparent p-1.5 transition-colors hover:border-border hover:bg-muted/50"
            >
              <span
                className={
                  urgent
                    ? "grid size-11 shrink-0 place-items-center rounded-xl bg-danger-soft text-danger"
                    : "grid size-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary"
                }
              >
                <span className="text-center leading-none">
                  <span className="block font-display text-[15px] font-bold">{date.getUTCDate()}</span>
                  <span className="mt-0.5 block text-[8px] font-semibold uppercase tracking-wide">
                    {months[date.getUTCMonth()]}
                  </span>
                </span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[12px] font-semibold">{exam.subject}</span>
                <span className="block truncate text-[10.5px] text-muted-foreground">
                  {exam.title} · {exam.time}
                </span>
              </span>
              <span className={urgent ? "shrink-0 text-[9.5px] font-bold text-danger" : "shrink-0 text-[9.5px] font-semibold text-muted-foreground"}>
                {t(`${exam.daysToStudy}d`, `${exam.daysToStudy}η`)}
              </span>
            </Link>
          );
        })}
        <Link href="/dashboard/planner" className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline">
          {t("Open study planner", "Άνοιγμα προγράμματος μελέτης")}
          <ArrowRight className="size-3" aria-hidden="true" />
        </Link>
      </CardContent>
    </Card>
  );
}
