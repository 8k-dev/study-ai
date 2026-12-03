import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { getLang } from "@/lib/i18n/server";

interface ToolHeaderProps {
  title: string;
  description: string;
  icon: LucideIcon;
  tone?: string;
  badge?: string;
  children?: ReactNode;
}

export async function ToolHeader({
  title,
  description,
  icon: Icon,
  tone = "bg-primary-soft text-primary",
  badge,
  children,
}: ToolHeaderProps) {
  const lang = await getLang();
  const badgeText = badge ?? (lang === "el" ? "Διαδραστική επίδειξη" : "Interactive demo");

  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3.5">
        <span
          className={cn(
            "grid size-11 shrink-0 place-items-center rounded-[14px] sm:size-12 sm:rounded-2xl",
            tone,
          )}
        >
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {lang === "el" ? "Εργαλείο μελέτης" : "Study tool"}
            </p>
            {badgeText ? (
              <Badge variant="warning" className="px-2 py-0 text-[9px]">
                {badgeText}
              </Badge>
            ) : null}
          </div>
          <h1 className="mt-0.5 font-display text-[24px] font-bold leading-tight tracking-[-0.035em] sm:text-[28px]">
            {title}
          </h1>
          <p className="mt-1 max-w-2xl text-pretty text-[12.5px] leading-relaxed text-muted-foreground sm:text-[13px]">
            {description}
          </p>
        </div>
      </div>
      {children ? <div className="shrink-0">{children}</div> : null}
    </header>
  );
}
