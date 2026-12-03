"use client";

import { Languages } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang } = useI18n();
  const next = lang === "el" ? "en" : "el";

  return (
    <button
      type="button"
      onClick={() => setLang(next)}
      aria-label={lang === "el" ? "Switch to English" : "Αλλαγή στα ελληνικά"}
      title={lang === "el" ? "Switch to English" : "Αλλαγή στα ελληνικά"}
      className={cn(
        "inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card/70 px-2.5 text-[11px] font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <Languages className="size-3.5" aria-hidden="true" />
      <span>{lang === "el" ? "EN" : "ΕΛ"}</span>
    </button>
  );
}
