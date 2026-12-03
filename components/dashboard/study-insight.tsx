"use client";

import Link from "next/link";
import { ArrowUpRight, Lightbulb, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function StudyInsight() {
  const { t } = useI18n();
  return (
    <div className="relative overflow-hidden rounded-[24px] border border-primary/15 bg-gradient-to-br from-primary-soft via-card to-card p-5">
      <div className="absolute -right-8 -top-8 size-28 rounded-full border-[12px] border-primary/10" aria-hidden="true" />
      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="grid size-9 place-items-center rounded-xl bg-card text-primary shadow-soft">
            <Lightbulb className="size-4" aria-hidden="true" />
          </span>
          <span className="rounded-full border border-border bg-card/60 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            {t("Study tip", "Συμβουλή μελέτης")}
          </span>
        </div>
        <p className="mt-3 text-[12.5px] font-semibold">
          {t("Active recall beats re-reading.", "Η ενεργητική ανάκληση κερδίζει το ξαναδιάβασμα.")}
        </p>
        <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted-foreground">
          {t(
            "Close your notes, explain the topic out loud, then check what you missed. Ten minutes of recall is worth an hour of highlighting.",
            "Κλείσε τις σημειώσεις σου, εξήγησε το θέμα φωναχτά και μετά έλεγξε τι σου διέφυγε. Δέκα λεπτά ανάκλησης αξίζουν όσο μία ώρα υπογράμμιση.",
          )}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/dashboard/flashcards" className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-[10.5px] font-semibold text-primary-foreground transition-opacity hover:opacity-90">
            <Sparkles className="size-3" aria-hidden="true" />
            {t("Start a flashcard set", "Ξεκίνα κάρτες μνήμης")}
          </Link>
          <Link href="/dashboard/tutor" className="inline-flex items-center gap-1 rounded-full px-2 py-1.5 text-[10.5px] font-semibold text-primary hover:underline">
            {t("Ask the tutor", "Ρώτα τον δάσκαλο")}
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
