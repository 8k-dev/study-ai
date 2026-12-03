"use client";

import Link from "next/link";
import { ArrowRight, FileText, History, Layers, ListChecks, Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getRecentActivity } from "@/lib/demo-data";
import { useI18n } from "@/lib/i18n";
import type { ActivityItem } from "@/types";

const config: Record<ActivityItem["type"], { icon: typeof Sparkles; tone: string; href: string }> = {
  tutor: { icon: Sparkles, tone: "bg-primary-soft text-primary", href: "/dashboard/tutor" },
  quiz: { icon: ListChecks, tone: "bg-amber-500/10 text-amber-600 dark:text-amber-400", href: "/dashboard/quiz" },
  flashcards: { icon: Layers, tone: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400", href: "/dashboard/flashcards" },
  summary: { icon: FileText, tone: "bg-teal-500/10 text-teal-600 dark:text-teal-400", href: "/dashboard/summariser" },
  planner: { icon: History, tone: "bg-rose-500/10 text-rose-600 dark:text-rose-400", href: "/dashboard/planner" },
};

export function RecentActivity() {
  const { t, lang } = useI18n();
  const recentActivity = getRecentActivity(lang);

  return (
    <Card className="flex flex-col">
      <CardHeader className="pb-3">
        <CardTitle>{t("Recent activity", "Πρόσφατη δραστηριότητα")}</CardTitle>
        <CardDescription>{t("Your last few study sessions.", "Οι τελευταίες σου συνεδρίες μελέτης.")}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <ol className="relative space-y-1 before:absolute before:bottom-4 before:left-[19px] before:top-4 before:w-px before:bg-border">
          {recentActivity.map((activity) => {
            const { icon: Icon, tone, href } = config[activity.type];
            return (
              <li key={activity.id} className="relative">
                <Link href={href} className="flex items-start gap-3 rounded-xl px-1 py-2.5 transition-colors hover:bg-muted/50">
                  <span className={`relative z-10 grid size-[38px] shrink-0 place-items-center rounded-xl ring-4 ring-card ${tone}`}>
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-medium">{activity.title}</span>
                    <span className="mt-0.5 block truncate text-[10.5px] text-muted-foreground">{activity.detail}</span>
                    <span className="mt-1 block text-[10px] text-muted-foreground">{activity.when}</span>
                  </span>
                  <ArrowRight className="mt-2 size-3.5 shrink-0 text-muted-foreground/40" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ol>
      </CardContent>
    </Card>
  );
}
