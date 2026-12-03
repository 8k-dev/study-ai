"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function RoleSwitcher() {
  const pathname = usePathname();
  const { t } = useI18n();

  const roles = [
    { href: "/login", label: t("Student", "Μαθητής") },
    { href: "/login/teacher", label: t("Teacher", "Εκπαιδευτικός") },
    { href: "/login/admin", label: t("Administrator", "Διαχειριστής") },
  ];

  return (
    <div
      role="tablist"
      aria-label={t("Choose account type", "Επιλογή τύπου λογαριασμού")}
      className="grid grid-cols-3 gap-1 rounded-full border border-border bg-muted/70 p-1"
    >
      {roles.map((role) => {
        const active = pathname === role.href;
        return (
          <Link
            key={role.href}
            href={role.href}
            role="tab"
            aria-selected={active}
            className={cn(
              "rounded-full px-2 py-1.5 text-center text-[11.5px] font-semibold transition-all duration-200",
              active
                ? "bg-card text-foreground shadow-soft"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {role.label}
          </Link>
        );
      })}
    </div>
  );
}
