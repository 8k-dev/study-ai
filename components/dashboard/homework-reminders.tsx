"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, ClipboardList } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/switch";
import { getDemoHomework } from "@/lib/demo-data";
import { useI18n } from "@/lib/i18n";
import type { HomeworkItem } from "@/types";

const STORAGE_KEY = "studyai.homework-demo";

const priorityVariant = {
  high: "danger",
  medium: "warning",
  low: "outline",
} as const;

export function HomeworkReminders() {
  const { t, lang } = useI18n();
  const [items, setItems] = useState<HomeworkItem[]>(() => getDemoHomework(lang));

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync localized demo items with language
    setItems((current) => {
      const done = new Map(current.map((i) => [i.id, i.completed]));
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const saved = JSON.parse(raw) as Record<string, boolean>;
          for (const [id, v] of Object.entries(saved)) done.set(id, v);
        }
      } catch {
        // ignore
      }
      return getDemoHomework(lang).map((item) => ({ ...item, completed: done.get(item.id) ?? item.completed }));
    });
  }, [lang]);

  function toggle(id: string, completed: boolean) {
    setItems((current) => {
      const next = current.map((item) => (item.id === id ? { ...item, completed } : item));
      try {
        const saved = Object.fromEntries(next.map((item) => [item.id, item.completed]));
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      } catch {
        // State still updates without persistence.
      }
      return next;
    });
  }

  const open = items.filter((item) => !item.completed).length;

  return (
    <Card className="flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="flex items-center gap-2">
              <ClipboardList className="size-4 text-primary" aria-hidden="true" />
              {t("Homework reminders", "Υπενθυμίσεις εργασιών")}
            </CardTitle>
            <CardDescription>
              {open === 0
                ? t("Everything is complete — well done.", "Όλα ολοκληρωμένα — μπράβο σου.")
                : t(`${open} tasks still open`, `${open} εργασίες ακόμα ανοιχτές`)}
            </CardDescription>
          </div>
          <Badge variant={open === 0 ? "success" : "warning"}>
            {open === 0 ? t("All done", "Όλα έτοιμα") : t(`${open} open`, `${open} ανοιχτές`)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <ul className="space-y-1">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-start gap-3 rounded-xl px-1 py-2.5 transition-colors hover:bg-muted/50"
            >
              <span className="pt-0.5">
                <Checkbox
                  id={`homework-${item.id}`}
                  checked={item.completed}
                  onCheckedChange={(value) => toggle(item.id, value)}
                  label={t(
                    `Mark ${item.title} as ${item.completed ? "incomplete" : "complete"}`,
                    `Σήμανση «${item.title}» ως ${item.completed ? "μη ολοκληρωμένη" : "ολοκληρωμένη"}`,
                  )}
                />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p
                    className={
                      item.completed
                        ? "text-[12px] font-medium text-muted-foreground line-through"
                        : "text-[12px] font-medium"
                    }
                  >
                    {item.title}
                  </p>
                  <Badge variant={priorityVariant[item.priority]} className="px-1.5 py-0 text-[9px]">
                    {t(
                      item.priority === "high" ? "high" : item.priority === "medium" ? "medium" : "low",
                      item.priority === "high" ? "υψηλή" : item.priority === "medium" ? "μέτρια" : "χαμηλή",
                    )}
                  </Badge>
                </div>
                <p className="mt-0.5 text-[10.5px] text-muted-foreground">
                  {item.subject} · {item.dueLabel}
                </p>
              </div>
              {item.completed ? (
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
              ) : null}
            </li>
          ))}
        </ul>
      </CardContent>
      <div className="border-t border-border px-5 py-3 sm:px-6">
        <Link
          href="/dashboard/planner"
          className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-primary hover:underline"
        >
          {t("Manage tasks in your planner", "Διαχείριση εργασιών στο πρόγραμμά σου")}
          <ArrowRight className="size-3" aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}
