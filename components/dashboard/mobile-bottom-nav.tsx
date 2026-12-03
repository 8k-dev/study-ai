"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, House, ScanLine, Settings, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { t } = useI18n();

  const items = [
    { href: "/dashboard", label: t("Home", "Αρχική"), icon: House },
    { href: "/dashboard/tutor", label: t("Tutor", "Δάσκαλος"), icon: Sparkles },
    { href: "/dashboard/homework", label: t("Homework", "Εργασίες"), icon: ScanLine },
    { href: "/dashboard/planner", label: t("Planner", "Πρόγραμμα"), icon: CalendarDays },
    { href: "/dashboard/settings", label: t("Settings", "Ρυθμίσεις"), icon: Settings },
  ];

  return (
    <nav
      aria-label={t("Mobile navigation", "Πλοήγηση κινητού")}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border glass pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="grid grid-cols-5 px-1">
        {items.map((item) => {
          const active =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-xl py-2.5 text-[10px] font-medium transition-colors",
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span
                  className={cn(
                    "grid h-6 w-10 place-items-center rounded-full transition-colors",
                    active ? "bg-primary-soft" : "",
                  )}
                >
                  <item.icon className="size-[18px]" aria-hidden="true" />
                </span>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
