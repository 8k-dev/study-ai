"use client";

import { FlaskConical } from "lucide-react";
import type { ReactNode } from "react";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function ToolDemoNotice({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { t } = useI18n();

  return (
    <div
      role="note"
      aria-label={t("Demo notice", "Σημείωση επίδειξης")}
      className={cn(
        "flex items-start gap-2.5 rounded-xl border border-border bg-muted/50 px-3.5 py-2.5 text-[11px] leading-relaxed text-muted-foreground",
        className,
      )}
    >
      <FlaskConical className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden="true" />
      <p>{children}</p>
    </div>
  );
}
