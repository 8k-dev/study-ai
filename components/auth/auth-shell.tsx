"use client";

import Link from "next/link";
import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useI18n } from "@/lib/i18n";
import type { ReactNode } from "react";

export function AuthShell({ children }: { children: ReactNode }) {
  const { t } = useI18n();

  const highlights = [
    t(
      "A personal AI tutor, available any time",
      "Ένας προσωπικός δάσκαλος AI, διαθέσιμος όποτε θέλεις",
    ),
    t(
      "Homework help that explains, not shortcuts",
      "Βοήθεια με την εργασία που εξηγεί, δεν δίνει έτοιμες λύσεις",
    ),
    t(
      "Quizzes, summaries and flashcards in one place",
      "Κουίζ, περιλήψεις και κάρτες μελέτης σε ένα μέρος",
    ),
  ];

  return (
    <div className="min-h-dvh bg-background lg:grid lg:grid-cols-[0.92fr_1.08fr]">
      <aside className="relative hidden overflow-hidden bg-[#06070b] p-10 text-white lg:flex lg:flex-col">
        <div className="absolute inset-0 bg-grid opacity-[0.12]" aria-hidden="true" />
        <div
          className="absolute -left-24 top-1/4 size-[420px] rounded-full bg-primary/25 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-24 right-0 size-[360px] rounded-full bg-[#5e5ce6]/20 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative">
          <Logo inverted />
        </div>

        <div className="relative my-auto py-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-white/70">
            <Sparkles className="size-3.5 text-[#7cb8ff]" aria-hidden="true" />
            {t("Your Personal AI Learning Assistant", "Ο προσωπικός σου βοηθός μάθησης με AI")}
          </span>
          <h1 className="mt-6 max-w-md text-balance font-display text-[2.6rem] font-bold leading-[1.08] tracking-[-0.045em]">
            {t("A calmer way to study starts here.", "Ένας πιο ήρεμος τρόπος μελέτης ξεκινά εδώ.")}
          </h1>
          <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-white/55">
            {t(
              "Everything a student needs to understand more, stress less and make real progress — in one beautiful workspace.",
              "Όλα όσα χρειάζεται ένας μαθητής για να καταλαβαίνει περισσότερα, να αγχώνεται λιγότερο και να κάνει πραγματική πρόοδο — σε έναν όμορφο χώρο.",
            )}
          </p>

          <ul className="mt-8 space-y-3">
            {highlights.map((highlight) => (
              <li key={highlight} className="flex items-center gap-3 text-[13px] text-white/70">
                <CheckCircle2 className="size-4 shrink-0 text-[#7ee2b8]" aria-hidden="true" />
                {highlight}
              </li>
            ))}
          </ul>

          <div className="mt-10 max-w-sm rounded-2xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur-xl">
            <div className="flex items-center gap-2">
              <span className="grid size-7 place-items-center rounded-lg bg-primary/20">
                <Sparkles className="size-3.5 text-[#7cb8ff]" aria-hidden="true" />
              </span>
              <p className="text-[11px] font-semibold text-white/80">StudyAI Tutor</p>
              <span className="ml-auto rounded-full bg-[#7ee2b8]/15 px-2 py-0.5 text-[9px] font-semibold text-[#7ee2b8]">
                {t("Sample", "Δείγμα")}
              </span>
            </div>
            <p className="mt-3 rounded-xl rounded-tl-sm bg-white/8 px-3 py-2 text-[11.5px] leading-relaxed text-white/75">
              {t(
                "Can you explain why the quadratic formula works?",
                "Μπορείς να εξηγήσεις γιατί ισχύει ο τύπος της δευτεροβάθμιας εξίσωσης;",
              )}
            </p>
            <p className="mt-2 rounded-xl rounded-tr-sm bg-primary/20 px-3 py-2 text-[11.5px] leading-relaxed text-white/85">
              {t(
                "Let's derive it together. We start by completing the square on ax² + bx + c = 0…",
                "Ας την αποδείξουμε μαζί. Ξεκινάμε συμπληρώνοντας το τετράγωνο στο ax² + bx + c = 0…",
              )}
            </p>
          </div>
        </div>

        <div className="relative flex items-center justify-between border-t border-white/10 pt-5 text-[11px] text-white/35">
          <span>© 2026 StudyAI</span>
          <span>
            {t("Built for schools · Free for students", "Φτιαγμένο για σχολεία · Δωρεάν για μαθητές")}
          </span>
        </div>
      </aside>

      <main className="relative flex min-h-dvh flex-col">
        <div className="flex items-center justify-between px-5 py-5 lg:hidden">
          <Logo size="sm" />
          <ThemeToggle />
        </div>

        <div className="absolute right-6 top-6 hidden lg:block">
          <ThemeToggle />
        </div>

        <div className="flex flex-1 items-center justify-center px-4 pb-10 sm:px-6 lg:px-12">
          <div className="w-full max-w-[440px] animate-fade-up">
            <div className="rounded-[28px] border border-border bg-card p-6 shadow-lift sm:p-8">
              {children}
            </div>
            <div className="mt-5 flex items-center justify-between gap-4 px-1 text-[11px] text-muted-foreground">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                {t("Back to studyai.app", "Επιστροφή στο studyai.app")}
              </Link>
              <a
                href="mailto:help@studyai.app"
                className="transition-colors hover:text-foreground"
              >
                {t("Need help?", "Χρειάζεσαι βοήθεια;")}
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
