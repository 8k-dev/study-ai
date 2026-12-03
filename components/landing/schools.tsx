"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Check,
  GraduationCap,
  KeyRound,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { buttonVariants } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { minutesLabel, cn } from "@/lib/utils";

export function Schools() {
  const { t, lang } = useI18n();

  const points = [
    t("One access code for every student and classroom", "Ένας κωδικός πρόσβασης για κάθε μαθητή και τάξη"),
    t("Teacher-friendly insights without extra admin work", "Πληροφορίες φιλικές προς τον εκπαιδευτικό, χωρίς επιπλέον διοικητική δουλειά"),
    t("Aligned to Greek and international curricula", "Ευθυγραμμισμένο με ελληνικά και διεθνή προγράμματα σπουδών"),
    t("Role-based accounts for teachers and administrators", "Λογαριασμοί με ρόλους για εκπαιδευτικούς και διοικητικούς"),
  ];

  const metrics = [
    { label: t("Active students", "Ενεργοί μαθητές"), value: "428", icon: Users, delta: "+6.2%" },
    {
      label: t("Avg. weekly study", "Μέση εβδομαδιαία μελέτη"),
      value: minutesLabel(220, lang),
      icon: BarChart3,
      delta: "+14%",
    },
    {
      label: t("Curriculum", "Πρόγραμμα σπουδών"),
      value: t("Greek", "Ελληνικό"),
      icon: GraduationCap,
      delta: t("Lykeio", "Λύκειο"),
    },
  ];

  return (
    <section id="schools" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#0a0b0f] p-6 text-white shadow-lift sm:p-10 lg:p-14">
            <div
              className="absolute inset-0 bg-grid opacity-[0.14]"
              aria-hidden="true"
            />
            <div
              className="absolute -right-32 -top-32 size-[420px] rounded-full bg-primary/25 blur-[110px]"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-40 left-1/3 size-[360px] rounded-full bg-[#5e5ce6]/20 blur-[100px]"
              aria-hidden="true"
            />

            <div className="relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70">
                  <GraduationCap className="size-3.5" aria-hidden="true" />
                  {t("For schools", "Για σχολεία")}
                </span>
                <h2 className="mt-5 max-w-xl text-balance font-display text-3xl font-bold leading-[1.1] tracking-[-0.04em] sm:text-[2.7rem]">
                  {t(
                    "Bring every student's learning into focus.",
                    "Βάλτε τη μάθηση κάθε μαθητή στο επίκεντρο.",
                  )}
                </h2>
                <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/60">
                  {t(
                    "Give your students a learning assistant that feels personal — and give your team the clarity to support them. StudyAI fits around your timetable, not the other way round.",
                    "Δώστε στους μαθητές σας έναν βοηθό μάθησης που νιώθει προσωπικός — και δώστε στην ομάδα σας τη σαφήνεια για να τους στηρίζει. Το StudyAI προσαρμόζεται στο πρόγραμμά σας, όχι το αντίστροφο.",
                  )}
                </p>

                <ul className="mt-7 space-y-3">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-[14px] text-white/80">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary/20 text-[#7cb8ff]">
                        <Check className="size-3" aria-hidden="true" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="mailto:schools@studyai.app?subject=StudyAI%20school%20demo"
                    className={cn(
                      buttonVariants({ size: "md" }),
                      "bg-white text-[#0a0b0f] shadow-none hover:bg-white/90",
                    )}
                  >
                    {t("Request a school demo", "Ζητήστε επίδειξη για το σχολείο σας")}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                  <Link
                    href="/login/admin"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "md" }),
                      "border-white/20 bg-white/5 text-white shadow-none hover:border-white/40 hover:bg-white/10",
                    )}
                  >
                    {t("Administrator sign in", "Σύνδεση διαχειριστή")}
                  </Link>
                </div>
              </div>

              <div className="relative">
                <div className="rounded-[24px] border border-white/12 bg-white/[0.06] p-5 backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/45">
                        {t("School overview", "Επισκόπηση σχολείου")}
                      </p>
                      <p className="mt-1 font-display text-lg font-semibold tracking-tight">
                        Aegean Academy
                      </p>
                    </div>
                    <span className="rounded-full border border-blue-300/20 bg-blue-400/10 px-2.5 py-1 text-[10px] font-semibold text-blue-200">
                      {t("Illustrative preview", "Ενδεικτική προεπισκόπηση")}
                    </span>
                  </div>

                  <div className="mt-5 space-y-2.5">
                    {metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3"
                      >
                        <span className="grid size-9 place-items-center rounded-xl bg-white/8 text-white/70">
                          <metric.icon className="size-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] text-white/45">{metric.label}</p>
                          <p className="text-[15px] font-semibold tracking-tight">
                            {metric.value}
                          </p>
                        </div>
                        <span className="text-[11px] font-medium text-[#7ee2b8]">
                          {metric.delta}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 rounded-2xl border border-dashed border-white/15 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="grid size-9 place-items-center rounded-xl bg-primary/15 text-[#7cb8ff]">
                          <KeyRound className="size-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-[11px] text-white/45">
                            {t("School access code", "Κωδικός πρόσβασης σχολείου")}
                          </p>
                          <p className="font-mono text-sm font-semibold tracking-[0.22em] text-white">
                            ATHENS
                          </p>
                        </div>
                      </div>
                      <ShieldCheck className="size-4 text-white/30" aria-hidden="true" />
                    </div>
                  </div>

                  <p className="mt-3 text-center text-[10px] text-white/35">
                    {t(
                      "Sample data shown. Dashboards connect to your school in Phase 2.",
                      "Ενδεικτικά δεδομένα. Οι πίνακες ελέγχου συνδέονται με το σχολείο σας στη Φάση 2.",
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
