"use client";

import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export default function NotFound() {
  const { t } = useI18n();
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-5 text-center">
      <Logo href="/" size="lg" className="mb-10" />
      <span className="grid size-16 place-items-center rounded-[22px] bg-primary-soft text-primary">
        <Compass className="size-7" aria-hidden="true" />
      </span>
      <p className="mt-6 font-display text-6xl font-extrabold tracking-[-0.06em] text-muted-foreground/30">
        404
      </p>
      <h1 className="mt-2 text-balance font-display text-2xl font-bold tracking-tight">
        {t("This page took a study break.", "Αυτή η σελίδα πήγε για διάλειμμα.")}
      </h1>
      <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-muted-foreground">
        {t(
          "The page you're looking for doesn't exist or has moved. Let's get you back on track.",
          "Η σελίδα που ψάχνεις δεν υπάρχει ή έχει μετακινηθεί. Ας σε πάμε πίσω στη σωστή διαδρομή.",
        )}
      </p>
      <div className="mt-7 flex gap-3">
        <Link href="/" className={cn(buttonVariants({ variant: "secondary" }), "gap-2")}>
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t("Home", "Αρχική")}
        </Link>
        <Link href="/dashboard" className={buttonVariants()}>
          {t("Go to dashboard", "Πήγαινε στον πίνακα ελέγχου")}
        </Link>
      </div>
    </div>
  );
}
