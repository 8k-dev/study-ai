"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ArrowUpRight, LifeBuoy, Sparkles, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { useStudent } from "@/components/providers/student-provider";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useI18n } from "@/lib/i18n";
import { gradeLabel } from "@/lib/labels";
import { cn } from "@/lib/utils";
import { learnNav, organiseNav, accountNav, navText, type NavItem } from "./nav-config";

function isActive(pathname: string, item: NavItem) {
  return item.href === "/dashboard"
    ? pathname === "/dashboard"
    : pathname.startsWith(item.href);
}

function NavGroup({
  title,
  items,
  onNavigate,
}: {
  title: string;
  items: NavItem[];
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const { lang } = useI18n();
  return (
    <div>
      <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {title}
      </p>
      <ul className="space-y-0.5">
        {items.map((item) => {
          const active = isActive(pathname, item);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all duration-200",
                  active
                    ? "bg-primary-soft text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {active ? (
                  <span className="absolute inset-y-2 left-0 w-[3px] rounded-full bg-primary" />
                ) : null}
                <item.icon
                  className={cn(
                    "size-[17px] transition-colors",
                    active ? "text-primary" : "text-muted-foreground group-hover:text-foreground",
                  )}
                  aria-hidden="true"
                />
                <span className="truncate">{navText(item.label, lang)}</span>
                {active ? (
                  <span className="ml-auto size-1.5 rounded-full bg-primary" aria-hidden="true" />
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Sidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { student } = useStudent();
  const { t, lang } = useI18n();
  const pathname = usePathname();

  useEffect(() => {
    onClose();
    // Close the mobile drawer whenever the route changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        aria-label={t("Dashboard navigation", "Πλοήγηση πίνακα ελέγχου")}
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[276px] flex-col border-r border-border bg-sidebar backdrop-blur-2xl transition-transform duration-300 ease-out lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <Logo size="md" />
          <button
            type="button"
            onClick={onClose}
            aria-label={t("Close navigation", "Κλείσιμο πλοήγησης")}
            className="grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground lg:hidden"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <nav
          aria-label={t("Study tools", "Εργαλεία μελέτης")}
          className="pretty-scrollbar flex-1 space-y-5 overflow-y-auto px-3 pb-4 pt-2"
        >
          <NavGroup title={t("Learn", "Μάθηση")} items={learnNav} onNavigate={onClose} />
          <NavGroup title={t("Organise", "Οργάνωση")} items={organiseNav} onNavigate={onClose} />
          <NavGroup title={t("Account", "Λογαριασμός")} items={accountNav} onNavigate={onClose} />
        </nav>

        <div className="space-y-3 px-3 pb-4">
          <div className="relative overflow-hidden rounded-2xl border border-primary/15 bg-gradient-to-br from-primary-soft to-card p-4">
            <div
              className="absolute -right-6 -top-6 size-20 rounded-full border-[10px] border-primary/10"
              aria-hidden="true"
            />
            <div className="flex items-center gap-2">
              <Badge variant="primary" className="gap-1">
                <Sparkles className="size-3" aria-hidden="true" />
                {t("Free access", "Δωρεάν πρόσβαση")}
              </Badge>
            </div>
            <p className="mt-2.5 text-[12.5px] font-semibold leading-snug">
              {t(
                "All six study tools are included with your school account.",
                "Και τα έξι εργαλεία μελέτης περιλαμβάνονται στον σχολικό σου λογαριασμό.",
              )}
            </p>
            <Link
              href="/#free"
              className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline"
            >
              {t("About student access", "Σχετικά με την πρόσβαση μαθητών")}
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-border bg-card/70 p-2.5">
            <Avatar firstName={student.firstName} lastName={student.lastName} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12px] font-semibold">
                {student.firstName} {student.lastName}
              </p>
              <p className="truncate text-[10.5px] text-muted-foreground">
                {gradeLabel(student.grade, lang)} · {student.school}
              </p>
            </div>
            <Link
              href="/dashboard/settings"
              aria-label={t("Open profile settings", "Άνοιγμα ρυθμίσεων προφίλ")}
              className="grid size-7 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <a
            href="mailto:help@studyai.app"
            className="flex items-center gap-2 px-2 text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <LifeBuoy className="size-3.5" aria-hidden="true" />
            {t("Help & support", "Βοήθεια & υποστήριξη")}
          </a>
        </div>
      </aside>
    </>
  );
}
