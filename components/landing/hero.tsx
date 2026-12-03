"use client";

import Link from "next/link";
import { ArrowRight, Check, ShieldCheck, Sparkles } from "lucide-react";
import { AppPreview } from "@/components/landing/app-preview";
import { buttonVariants } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export function Hero() {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-40">
      <div className="absolute inset-0 -z-20 bg-radial-hero" aria-hidden="true" />
      <div
        className="absolute inset-x-0 top-0 -z-10 h-[620px] bg-grid [mask-image:radial-gradient(ellipse_60%_60%_at_50%_20%,black,transparent)] opacity-60"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft/80 px-3.5 py-1.5 text-[12px] font-medium text-primary backdrop-blur">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
            </span>
            {t(
              "Now onboarding schools for the 2026–27 year",
              "Τώρα δεχόμαστε σχολεία για τη χρονιά 2026–27",
            )}
          </div>

          <h1 className="animate-fade-up animation-delay-1 mt-6 text-balance font-display text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-[4.7rem]">
            {t("Your Personal", "Ο προσωπικός σου")}{" "}
            <span className="text-gradient-primary">
              {t("AI Learning", "βοηθός μάθησης AI")}
            </span>{" "}
            {t("Assistant.", "για κάθε μάθημα.")}
          </h1>

          <p className="animate-fade-up animation-delay-2 mx-auto mt-6 max-w-2xl text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-[17px]">
            {t(
              "StudyAI gives every student a patient, personal tutor — for homework, revision, quizzes and planning. Built with schools, aligned to your curriculum, and free for students.",
              "Το StudyAI δίνει σε κάθε μαθητή έναν υπομονετικό, προσωπικό δάσκαλο — για τις εργασίες, την επανάληψη, τα κουίζ και τον προγραμματισμό. Φτιαγμένο με τα σχολεία, ευθυγραμμισμένο με το πρόγραμμα σπουδών σου και δωρεάν για μαθητές.",
            )}
          </p>

          <div className="animate-fade-up animation-delay-3 mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/login"
              className={buttonVariants({ size: "lg", className: "w-full sm:w-auto" })}
            >
              {t("Start learning free", "Ξεκίνα δωρεάν")}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="#schools"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "w-full sm:w-auto",
              })}
            >
              {t("Explore for schools", "Δες για τα σχολεία")}
            </Link>
          </div>

          <div className="animate-fade-up animation-delay-4 mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Check className="size-3.5 text-success" aria-hidden="true" />
              {t("Free for students", "Δωρεάν για μαθητές")}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="size-3.5 text-success" aria-hidden="true" />
              {t("Private by design", "Ιδιωτικότητα εκ σχεδιασμού")}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
              {t("Greek & international curricula", "Ελληνικά & διεθνή προγράμματα")}
            </span>
          </div>
        </div>

        <div className="animate-fade-up animation-delay-4 mt-14 sm:mt-16">
          <AppPreview />
        </div>

        <div className="mt-16 border-t border-border/70 pt-8 sm:mt-20">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            {t("Designed for forward-thinking schools", "Σχεδιασμένο για σχολεία με όραμα")}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {[
              "AEGEAN ACADEMY",
              "St. Catherine's",
              "LYCEUM AT ATHENS",
              "Northgate Intl.",
              "Hellenic Horizons",
            ].map((name, index) => (
              <span
                key={name}
                className={
                  index % 2 === 0
                    ? "font-display text-[13px] font-bold tracking-[0.08em] text-muted-foreground"
                    : "font-display text-[14px] font-semibold tracking-tight text-muted-foreground"
                }
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
