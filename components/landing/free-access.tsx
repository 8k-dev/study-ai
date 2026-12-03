"use client";

import Link from "next/link";
import { ArrowRight, Check, HeartHandshake, LockKeyhole, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { buttonVariants } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export function FreeAccess() {
  const { t } = useI18n();

  const benefits = [
    t("No cost for students — ever", "Χωρίς κόστος για τους μαθητές — ποτέ"),
    t("No advertising and no selling of student data", "Χωρίς διαφημίσεις και χωρίς πώληση δεδομένων μαθητών"),
    t("Every tool in one place, on any device", "Όλα τα εργαλεία σε ένα μέρος, σε κάθε συσκευή"),
    t("Greek and English language support", "Υποστήριξη ελληνικής και αγγλικής γλώσσας"),
  ];

  const trust = [
    {
      icon: LockKeyhole,
      title: t("Private by design", "Ιδιωτικότητα εκ σχεδιασμού"),
      description: t(
        "Student data is treated as school data. Access is scoped, never sold, and never used for ads.",
        "Τα δεδομένα των μαθητών αντιμετωπίζονται ως σχολικά δεδομένα. Η πρόσβαση είναι περιορισμένη, δεν πωλείται ποτέ και δεν χρησιμοποιείται για διαφημίσεις.",
      ),
    },
    {
      icon: HeartHandshake,
      title: t("Funded by schools", "Χρηματοδοτείται από τα σχολεία"),
      description: t(
        "Schools sponsor access for their students, so cost never becomes a barrier to learning.",
        "Τα σχολεία παρέχουν πρόσβαση στους μαθητές τους, ώστε το κόστος να μη γίνεται ποτέ εμπόδιο στη μάθηση.",
      ),
    },
    {
      icon: Sparkles,
      title: t("No paywalled essentials", "Χωρίς κλειδωμένες βασικές λειτουργίες"),
      description: t(
        "Tutoring, homework help and revision are core learning rights — not premium upsells.",
        "Η διδασκαλία, η βοήθεια στις εργασίες και η επανάληψη είναι βασικά μαθησιακά δικαιώματα — όχι premium αναβαθμίσεις.",
      ),
    },
  ];

  return (
    <section id="free" className="scroll-mt-24 pb-20 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-primary/15 bg-gradient-to-br from-primary-soft via-card to-card p-6 shadow-soft sm:p-10 lg:p-14">
            <div className="absolute -right-24 -top-24 size-80 rounded-full border-[36px] border-primary/10" aria-hidden="true" />
            <div className="absolute -bottom-32 right-24 size-64 rounded-full border-[28px] border-accent/10" aria-hidden="true" />

            <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-card px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary shadow-soft">
                  {t("Student access", "Πρόσβαση μαθητών")}
                </span>
                <h2 className="mt-5 text-balance font-display text-3xl font-bold leading-[1.08] tracking-[-0.04em] sm:text-[2.7rem]">
                  {t("Free for every student.", "Δωρεάν για κάθε μαθητή.")}
                  <br className="hidden sm:block" /> {t("Always.", "Πάντα.")}
                </h2>
                <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
                  {t(
                    "We believe a great tutor should not depend on a family's budget. Your school provides the access code — StudyAI provides the learning. No card, no trial, no catches.",
                    "Πιστεύουμε ότι ένας εξαιρετικός δάσκαλος δεν πρέπει να εξαρτάται από τον οικογενειακό προϋπολογισμό. Το σχολείο σου δίνει τον κωδικό πρόσβασης — το StudyAI προσφέρει τη μάθηση. Χωρίς κάρτα, χωρίς δοκιμή, χωρίς παγίδες.",
                  )}
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link href="/login/school" className={buttonVariants({ size: "md" })}>
                    {t("Activate with school code", "Ενεργοποίηση με κωδικό σχολείου")}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <Link href="#schools" className={buttonVariants({ variant: "outline", size: "md" })}>
                    {t("How schools fund access", "Πώς χρηματοδοτείται η πρόσβαση")}
                  </Link>
                </div>
              </div>

              <div className="rounded-[24px] border border-border bg-card p-6 shadow-lift">
                <p className="text-[13px] font-semibold">{t("What free actually includes", "Τι περιλαμβάνει πραγματικά το δωρεάν")}</p>
                <ul className="mt-4 space-y-3">
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3 text-[13.5px]">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-success-soft text-success">
                        <Check className="size-3" aria-hidden="true" />
                      </span>
                      <span className="text-muted-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 rounded-xl bg-muted px-4 py-3 text-[11px] leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">{t("Demo note:", "Σημείωση demo:")}</span>{" "}
                  {t(
                    "school codes are validated client-side in this Phase 1 build. Real code verification is wired to Supabase in the next phase.",
                    "οι κωδικοί σχολείου ελέγχονται στην πλευρά του πελάτη σε αυτή την έκδοση Φάσης 1. Η πραγματική επαλήθευση θα συνδεθεί με το Supabase στην επόμενη φάση.",
                  )}
                </div>
              </div>
            </div>

            <div className="relative mt-12 grid gap-6 border-t border-border/80 pt-10 sm:grid-cols-3">
              {trust.map((item) => (
                <div key={item.title} className="flex gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-[13px] bg-card text-primary shadow-soft">
                    <item.icon className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[13.5px] font-semibold">{item.title}</p>
                    <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
