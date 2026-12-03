import { CircleCheck, Info, TriangleAlert, CircleX } from "lucide-react";
import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type AlertVariant = "info" | "success" | "warning" | "danger";

const styles: Record<AlertVariant, { wrap: string; icon: string; Icon: typeof Info }> = {
  info: {
    wrap: "border-primary/20 bg-primary-soft text-foreground",
    icon: "text-primary",
    Icon: Info,
  },
  success: {
    wrap: "border-success/20 bg-success-soft text-foreground",
    icon: "text-success",
    Icon: CircleCheck,
  },
  warning: {
    wrap: "border-warning/20 bg-warning-soft text-foreground",
    icon: "text-warning",
    Icon: TriangleAlert,
  },
  danger: {
    wrap: "border-danger/20 bg-danger-soft text-foreground",
    icon: "text-danger",
    Icon: CircleX,
  },
};

interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  title?: string;
}

export function Alert({
  variant = "info",
  title,
  className,
  children,
  ...props
}: AlertProps) {
  const { wrap, icon, Icon } = styles[variant];
  return (
    <div
      role={variant === "danger" ? "alert" : "status"}
      className={cn("flex gap-3 rounded-2xl border p-4", wrap, className)}
      {...props}
    >
      <Icon className={cn("mt-0.5 size-[18px] shrink-0", icon)} aria-hidden="true" />
      <div className="space-y-1 text-[13px] leading-relaxed">
        {title ? <p className="font-semibold">{title}</p> : null}
        <div className="text-muted-foreground">{children}</div>
      </div>
    </div>
  );
}
