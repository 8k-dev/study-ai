"use client";

import {
  ArrowUpRight,
  CalendarDays,
  FileText,
  Layers,
  ListChecks,
  ScanLine,
  Sparkles,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { useI18n } from "@/lib/i18n";

export function Features() {
  const { t } = useI18n();

  const features = [
    {
      icon: Sparkles,
      title: t("AI Tutor", "Δάσκαλος AI"),
      description: t(
        "A patient, always-available tutor that explains concepts step by step and adapts to the way your student learns.",
        "Ένας υπομονετικός δάσκαλος, πάντα διαθέσιμος, που εξηγεί έννοιες βήμα βήμα και προσαρμόζεται στον τρόπο που μαθαίνει κάθε μαθητής.",
      ),
      tag: t("Socratic explanations", "Σωκρατικές εξηγήσεις"),
      accent: "bg-primary-soft text-primary",
    },
    {
      icon: ScanLine,
      title: t("Homework Helper", "Βοήθεια για τις εργασίες"),
      description: t(
        "Upload a photo of a problem and get a guided explanation — not just the answer. Built to teach, not shortcut.",
        "Ανέβασε μια φωτογραφία της άσκησης και πάρε μια καθοδηγημένη εξήγηση — όχι μόνο την απάντηση. Φτιαγμένο για να διδάσκει, όχι για να συντομεύει.",
      ),
      tag: t("Photo & file upload", "Φωτογραφία & αρχείο"),
      accent: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    },
    {
      icon: ListChecks,
      title: t("Quiz Generator", "Δημιουργία κουίζ"),
      description: t(
        "Turn any subject into a practice quiz with the right difficulty, grade level and curriculum focus.",
        "Μετέτρεψε οποιοδήποτε μάθημα σε κουίζ εξάσκησης με το σωστό επίπεδο δυσκολίας, τάξη και προσανατολισμό προγράμματος σπουδών.",
      ),
      tag: t("Instant feedback", "Άμεση ανατροφοδότηση"),
      accent: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    },
    {
      icon: FileText,
      title: t("Lesson Summariser", "Σύνοψη μαθήματος"),
      description: t(
        "Condense notes, documents and chapters into clear summaries and revision points in seconds.",
        "Συμπύκνωσε σημειώσεις, έγγραφα και κεφάλαια σε καθαρές συνόψεις και σημεία επανάληψης μέσα σε δευτερόλεπτα.",
      ),
      tag: t("Notes, PDFs & text", "Σημειώσεις, PDF & κείμενο"),
      accent: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
    },
    {
      icon: Layers,
      title: t("Flashcards", "Κάρτες μνήμης"),
      description: t(
        "Beautiful, swipeable flashcards with spaced repetition so knowledge actually stays with them.",
        "Όμορφες κάρτες που τις σέρνεις με το δάχτυλο, με επανάληψη σε διαστήματα, ώστε η γνώση να μένει πραγματικά.",
      ),
      tag: t("Spaced repetition", "Επανάληψη σε διαστήματα"),
      accent: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    },
    {
      icon: CalendarDays,
      title: t("Study Planner", "Πρόγραμμα μελέτης"),
      description: t(
        "Exams, homework and study sessions in one calm calendar — with daily goals that build real momentum.",
        "Διαγωνίσματα, εργασίες και συνεδρίες μελέτης σε ένα ήρεμο ημερολόγιο — με ημερήσιους στόχους που χτίζουν πραγματική ροή.",
      ),
      tag: t("Smart scheduling", "Έξυπνος προγραμματισμός"),
      accent: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    },
  ];

  return (
    <section id="features" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-primary">
            {t("Everything in one place", "Όλα σε ένα μέρος")}
          </p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-[-0.04em] sm:text-[2.6rem] sm:leading-[1.1]">
            {t(
              "Six study tools. One calm, focused space.",
              "Έξι εργαλεία μελέτης. Ένας ήρεμος, συγκεντρωμένος χώρος.",
            )}
          </h2>
          <p className="mt-4 text-pretty text-[15px] leading-relaxed text-muted-foreground">
            {t(
              "StudyAI replaces a folder of scattered apps with one thoughtfully designed learning home — for every subject and every stage.",
              "Το StudyAI αντικαθιστά έναν φάκελο με διάσπαρτες εφαρμογές με ένα προσεγμένο σπίτι για τη μάθηση — για κάθε μάθημα και κάθε τάξη.",
            )}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 60}>
              <article className="group relative flex h-full flex-col rounded-[24px] border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div className="flex items-start justify-between">
                  <span
                    className={`grid size-11 place-items-center rounded-[14px] ${feature.accent}`}
                  >
                    <feature.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-border px-2.5 py-1 text-[10px] font-semibold tracking-wide text-muted-foreground">
                    {feature.tag}
                  </span>
                </div>
                <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.02em]">
                  {feature.title}
                </h3>
                <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
                <div className="mt-5 inline-flex items-center gap-1 text-[12px] font-semibold text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {t("Preview the experience", "Δες την εμπειρία")}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
