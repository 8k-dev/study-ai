"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarDays, FileText, Layers, ListChecks, ScanLine, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { learnNav, organiseNav, navText } from "./nav-config";

const icons = {
  "/dashboard/tutor": Sparkles,
  "/dashboard/homework": ScanLine,
  "/dashboard/quiz": ListChecks,
  "/dashboard/summariser": FileText,
  "/dashboard/flashcards": Layers,
  "/dashboard/planner": CalendarDays,
} as const;

const tones: Record<string, string> = {
  "/dashboard/tutor": "bg-primary-soft text-primary",
  "/dashboard/homework": "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  "/dashboard/quiz": "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  "/dashboard/summariser": "bg-teal-500/10 text-teal-600 dark:text-teal-400",
  "/dashboard/flashcards": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  "/dashboard/planner": "bg-rose-500/10 text-rose-600 dark:text-rose-400",
};

export function QuickActions() {
  const { t, lang } = useI18n();
  const items = [...learnNav.filter((item) => item.href !== "/dashboard"), ...organiseNav];

  return (
    <section aria-labelledby="quick-actions-heading">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 id="quick-actions-heading" className="text-[15px] font-semibold tracking-[-0.015em]">
            {t("Quick actions", "Γρήγορες ενέργειες")}
          </h2>
          <p className="mt-0.5 text-[12px] text-muted-foreground">
            {t("Jump straight into your study tools.", "Μπες απευθείας στα εργαλεία μελέτης σου.")}
          </p>
        </div>
        <span className="hidden text-[11px] font-medium text-muted-foreground sm:block">
          {t("6 tools included", "6 εργαλεία περιλαμβάνονται")}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
        {items.map((item) => {
          const Icon = icons[item.href as keyof typeof icons] ?? Sparkles;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group relative flex flex-col rounded-2xl border border-border bg-card p-4 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-lift"
            >
              <div className="flex items-start justify-between">
                <span className={`grid size-9 place-items-center rounded-xl ${tones[item.href]}`}>
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="size-3.5 text-muted-foreground/40 transition-colors group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-3 text-[12.5px] font-semibold">{navText(item.label, lang)}</p>
              <p className="mt-0.5 hidden text-[11px] leading-relaxed text-muted-foreground sm:block">
                {navText(item.description, lang)}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
