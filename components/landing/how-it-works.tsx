"use client";

import { ArrowRight, GraduationCap, LineChart, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { useI18n } from "@/lib/i18n";

export function HowItWorks() {
  const { t } = useI18n();

  const steps = [
    {
      number: "01",
      icon: GraduationCap,
      title: t("Join with your school code", "Μπες με τον κωδικό του σχολείου σου"),
      description: t(
        "Your school creates your account and shares a simple code. No credit card, no forms — just one click to get started.",
        "Το σχολείο σου δημιουργεί τον λογαριασμό και σου δίνει έναν απλό κωδικό. Χωρίς κάρτα, χωρίς φόρμες — μόνο ένα κλικ για να ξεκινήσεις.",
      ),
    },
    {
      number: "02",
      icon: Sparkles,
      title: t("Learn with your AI assistant", "Μάθε με τον βοηθό AI σου"),
      description: t(
        "Ask questions, scan homework, generate quizzes and build flashcards. StudyAI adapts to your grade, curriculum and goals.",
        "Κάνε ερωτήσεις, σκάναρε εργασίες, δημιούργησε κουίζ και κάρτες μνήμης. Το StudyAI προσαρμόζεται στην τάξη, το πρόγραμμα σπουδών και τους στόχους σου.",
      ),
    },
    {
      number: "03",
      icon: LineChart,
      title: t("See real progress add up", "Δες την πραγματική πρόοδο να μεγαλώνει"),
      description: t(
        "Daily goals, streaks and clear subject insights keep students motivated — and give teachers a calm overview.",
        "Ημερήσιοι στόχοι, σερί και καθαρές εικόνες ανά μάθημα κρατούν τους μαθητές σε κίνηση — και δίνουν στους εκπαιδευτικούς μια ήρεμη εικόνα.",
      ),
    },
  ];

  return (
    <section id="how-it-works" className="scroll-mt-24 border-y border-border bg-card/50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-primary">
            {t("How it works", "Πώς λειτουργεί")}
          </p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-[-0.04em] sm:text-[2.6rem] sm:leading-[1.1]">
            {t(
              "From school code to study habit in minutes.",
              "Από τον κωδικό του σχολείου στη συνήθεια μελέτης σε λίγα λεπτά.",
            )}
          </h2>
          <p className="mt-4 text-pretty text-[15px] leading-relaxed text-muted-foreground">
            {t(
              "We designed onboarding to be the easiest part of the day — for students, teachers and school leaders.",
              "Σχεδιάσαμε την εγγραφή ώστε να είναι το πιο εύκολο κομμάτι της ημέρας — για μαθητές, εκπαιδευτικούς και διευθυντές σχολείων.",
            )}
          </p>
        </Reveal>

        <div className="relative mt-12">
          <div
            className="absolute left-[6%] right-[6%] top-[46px] hidden border-t border-dashed border-border lg:block"
            aria-hidden="true"
          />
          <ol className="relative grid gap-5 lg:grid-cols-3">
            {steps.map((step, index) => (
              <Reveal
                as="li"
                key={step.number}
                delay={index * 90}
                className="relative h-full rounded-[24px] border border-border bg-card p-6 shadow-soft"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl border border-primary/15 bg-primary-soft text-primary">
                    <step.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-[28px] font-extrabold leading-none tracking-tighter text-border dark:text-border">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-6 text-[17px] font-semibold tracking-[-0.02em]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="mt-10 flex items-center gap-2 text-[13px] font-medium text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5">
            <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
            {t("Average setup time under 3 minutes", "Μέσος χρόνος ρύθμισης κάτω από 3 λεπτά")}
          </span>
          <ArrowRight className="size-3.5 text-muted-foreground/50" aria-hidden="true" />
        </Reveal>
      </div>
    </section>
  );
}
