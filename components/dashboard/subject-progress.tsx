"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { getDemoSubjects } from "@/lib/demo-data";
import { useI18n } from "@/lib/i18n";
import { subjectLabel } from "@/lib/labels";

export function SubjectProgress() {
  const { t, lang } = useI18n();
  const subjects = getDemoSubjects(lang);

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle>{t("Subject progress", "Πρόοδος μαθημάτων")}</CardTitle>
            <CardDescription>
              {t("Across the Greek Lykeio curriculum", "Σε όλο το ελληνικό πρόγραμμα Λυκείου")}
            </CardDescription>
          </div>
          <Badge variant="outline">{t("6 subjects", "6 μαθήματα")}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3.5">
        {subjects.map((subject) => (
          <div key={subject.id}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className={`size-2 rounded-full ${subject.accentClass}`}
                  aria-hidden="true"
                />
                <span className="truncate text-[12px] font-medium">
                  {subjectLabel(subject.name, lang)}
                </span>
              </div>
              <span className="text-[11px] font-semibold text-muted-foreground">
                {subject.progress}%
              </span>
            </div>
            <Progress
              value={subject.progress}
              className="mt-1.5 h-1.5"
              barClassName={subject.accentClass}
              label={t(
                `${subjectLabel(subject.name, lang)} progress`,
                `Πρόοδος: ${subjectLabel(subject.name, lang)}`,
              )}
            />
          </div>
        ))}
        <Link
          href="/dashboard/settings"
          className="inline-flex items-center gap-1 pt-1 text-[11px] font-semibold text-primary hover:underline"
        >
          {t("Curriculum & grade settings", "Ρυθμίσεις προγράμματος & τάξης")}
          <ArrowRight className="size-3" aria-hidden="true" />
        </Link>
      </CardContent>
    </Card>
  );
}
