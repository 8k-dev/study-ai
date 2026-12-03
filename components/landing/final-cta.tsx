"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { buttonVariants } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function FinalCta() {
  const { t } = useI18n();

  return (
    <section className="pb-20 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#0071e3] via-[#0060c9] to-[#4f46c8] px-6 py-14 text-center text-white shadow-glow sm:px-12 sm:py-20">
            <div className="absolute inset-0 bg-grid opacity-[0.12]" aria-hidden="true" />
            <div className="absolute -left-20 -top-24 size-80 rounded-full bg-white/15 blur-[80px]" aria-hidden="true" />
            <div className="absolute -bottom-32 -right-16 size-96 rounded-full bg-[#9b86ff]/30 blur-[100px]" aria-hidden="true" />

            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">
                <Sparkles className="size-3.5" aria-hidden="true" />
                {t("Learning, reimagined", "Η μάθηση, αλλιώς")}
              </span>
              <h2 className="mt-5 text-balance font-display text-3xl font-bold leading-[1.08] tracking-[-0.04em] sm:text-[3rem]">
                {t(
                  "Give every student a tutor that never runs out of patience.",
                  "Δώσε σε κάθε μαθητή έναν δάσκαλο που δεν χάνει ποτέ την υπομονή του.",
                )}
              </h2>
              <p className="mt-4 text-pretty text-[15px] leading-relaxed text-white/70">
                {t(
                  "Join the schools building a calmer, more personal way to study. Students start free — schools lead the way.",
                  "Έλα μαζί με τα σχολεία που χτίζουν έναν πιο ήρεμο και προσωπικό τρόπο μελέτης. Οι μαθητές ξεκινούν δωρεάν — τα σχολεία δείχνουν τον δρόμο.",
                )}
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/login"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "w-full bg-white text-[#0060c9] shadow-none hover:bg-white/90 sm:w-auto",
                  )}
                >
                  {t("Student sign in", "Σύνδεση μαθητή")}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <a
                  href="mailto:schools@studyai.app?subject=StudyAI%20school%20demo"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "w-full border-white/25 bg-white/5 text-white shadow-none hover:border-white/45 hover:bg-white/10 sm:w-auto",
                  )}
                >
                  {t("Talk to our team", "Μίλησε με την ομάδα μας")}
                </a>
              </div>
              <p className="mt-5 text-[11px] text-white/50">
                {t(
                  "Free for students · Set up in minutes · Works on every device",
                  "Δωρεάν για μαθητές · Ρύθμιση σε λίγα λεπτά · Λειτουργεί σε κάθε συσκευή",
                )}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
