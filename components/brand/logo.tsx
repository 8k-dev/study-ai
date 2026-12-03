"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface LogoProps {
  href?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  showWordmark?: boolean;
  inverted?: boolean;
}

const markSizes = {
  sm: "size-8 rounded-[10px]",
  md: "size-9 rounded-[11px]",
  lg: "size-11 rounded-[14px]",
};

const wordSizes = {
  sm: "text-[15px]",
  md: "text-[17px]",
  lg: "text-[21px]",
};

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden bg-gradient-to-br from-[#0A84FF] via-[#0071E3] to-[#5E5CE6] text-white shadow-[0_8px_20px_-10px_rgba(0,113,227,0.9)]",
        markSizes.md,
        className,
      )}
      aria-hidden="true"
    >
      <span className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent" />
      <svg viewBox="0 0 24 24" fill="none" className="relative size-[62%]">
        <path
          d="M12 3.2c.62 4.75 3.13 7.26 7.88 7.88-4.75.62-7.26 3.13-7.88 7.88-.62-4.75-3.13-7.26-7.88-7.88 4.75-.62 7.26-3.13 7.88-7.88Z"
          fill="currentColor"
        />
        <circle cx="18.1" cy="18.1" r="2" fill="currentColor" fillOpacity=".9" />
      </svg>
    </span>
  );
}

export function Logo({
  href = "/",
  size = "md",
  className,
  showWordmark = true,
  inverted = false,
}: LogoProps) {
  const { t } = useI18n();
  const content = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className={cn(markSizes[size])} />
      {showWordmark ? (
        <span
          className={cn(
            "font-display font-bold leading-none tracking-[-0.035em]",
            inverted ? "text-white" : "text-foreground",
            wordSizes[size],
          )}
        >
          Study<span className="text-primary">AI</span>
        </span>
      ) : null}
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      aria-label={t("StudyAI home", "Αρχική σελίδα StudyAI")}
      className="inline-flex rounded-xl"
    >
      {content}
    </Link>
  );
}
