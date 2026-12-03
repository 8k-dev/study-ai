"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Bell,
  Check,
  ChevronRight,
  LogOut,
  Menu,
  MessageSquareText,
  Settings,
  UserRound,
} from "lucide-react";
import { useStudent } from "@/components/providers/student-provider";
import { Avatar } from "@/components/ui/avatar";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useI18n } from "@/lib/i18n";
import { clearDemoSession } from "@/lib/demo-auth";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { cn, initials } from "@/lib/utils";
import { findNavItem, navText } from "./nav-config";

function useDismiss(ref: React.RefObject<HTMLElement | null>, open: boolean, close: () => void) {
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) close();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [ref, open, close]);
}

function NotificationsMenu() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  useDismiss(ref, open, () => setOpen(false));

  const notifications = [
    {
      id: "n1",
      title: t("Maths exam in 7 days", "Εξέταση Μαθηματικών σε 7 ημέρες"),
      detail: t(
        "Algebra & Functions · add revision to your planner.",
        "Άλγεβρα & Συναρτήσεις · πρόσθεσε επανάληψη στο πρόγραμμά σου.",
      ),
      time: t("2h ago", "πριν από 2 ώρες"),
      href: "/dashboard/planner",
    },
    {
      id: "n2",
      title: t("Homework due today", "Εργασία για σήμερα"),
      detail: t(
        "Quadratic equations worksheet is still open.",
        "Το φύλλο ασκήσεων με τις εξισώσεις δευτέρου βαθμού είναι ακόμα ανοιχτό.",
      ),
      time: t("5h ago", "πριν από 5 ώρες"),
      href: "/dashboard/homework",
    },
    {
      id: "n3",
      title: t("New study insight", "Νέα παρατήρηση για τη μελέτη σου"),
      detail: t(
        "You studied 18% more than last week. Keep it going.",
        "Μελέτησες 18% περισσότερο από την προηγούμενη εβδομάδα. Συνέχισε έτσι.",
      ),
      time: t("Yesterday", "Χθες"),
      href: "/dashboard",
    },
  ];

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={
          unread
            ? t("Notifications, 3 unread", "Ειδοποιήσεις, 3 μη αναγνωσμένες")
            : t("Notifications", "Ειδοποιήσεις")
        }
        aria-expanded={open}
        aria-haspopup="dialog"
        className="relative grid size-9 place-items-center rounded-full border border-border bg-card/70 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Bell className="size-4" aria-hidden="true" />
        {unread ? (
          <span className="absolute right-2 top-2 size-2 rounded-full bg-primary ring-2 ring-card" />
        ) : null}
      </button>

      {open ? (
        <div
          role="dialog"
          aria-label={t("Notifications", "Ειδοποιήσεις")}
          className="absolute right-0 top-11 z-50 w-[320px] overflow-hidden rounded-2xl border border-border bg-card shadow-lift animate-fade-up"
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <p className="text-[13px] font-semibold">{t("Notifications", "Ειδοποιήσεις")}</p>
            <button
              type="button"
              onClick={() => setUnread(false)}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
            >
              <Check className="size-3" aria-hidden="true" />
              {t("Mark all read", "Σήμανση όλων ως αναγνωσμένων")}
            </button>
          </div>
          <ul className="max-h-80 overflow-y-auto">
            {notifications.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex gap-3 border-b border-border/60 px-4 py-3 transition-colors hover:bg-muted/60"
                >
                  <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-[12px] font-semibold">{item.title}</span>
                    <span className="mt-0.5 block text-[11px] leading-relaxed text-muted-foreground">
                      {item.detail}
                    </span>
                    <span className="mt-1 block text-[10px] text-muted-foreground">
                      {item.time}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="px-4 py-2.5 text-center text-[10px] text-muted-foreground">
            {t("Sample notifications · Phase 1 demo", "Δείγμα ειδοποιήσεων · Demo Φάσης 1")}
          </p>
        </div>
      ) : null}
    </div>
  );
}

function ProfileMenu() {
  const { student } = useStudent();
  const { t } = useI18n();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useDismiss(ref, open, () => setOpen(false));

  async function signOut() {
    setSigningOut(true);
    const supabase = getSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    clearDemoSession();
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={`${initials(student.firstName, student.lastName)} — ${t("open account menu", "άνοιγμα μενού λογαριασμού")}`}
        aria-expanded={open}
        aria-haspopup="menu"
        className="rounded-full ring-offset-2 ring-offset-background transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Avatar firstName={student.firstName} lastName={student.lastName} size="sm" />
      </button>

      {open ? (
        <div
          role="menu"
          aria-label={t("Account menu", "Μενού λογαριασμού")}
          className="absolute right-0 top-11 z-50 w-64 overflow-hidden rounded-2xl border border-border bg-card shadow-lift animate-fade-up"
        >
          <div className="flex items-center gap-3 border-b border-border px-4 py-3">
            <Avatar firstName={student.firstName} lastName={student.lastName} size="md" />
            <div className="min-w-0">
              <p className="truncate text-[12.5px] font-semibold">
                {student.firstName} {student.lastName}
              </p>
              <p className="truncate text-[10.5px] text-muted-foreground">{student.email}</p>
            </div>
          </div>
          <div className="p-1.5">
            <Link
              href="/dashboard/settings"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[12.5px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <UserRound className="size-4" aria-hidden="true" />
              {t("Profile & preferences", "Προφίλ & προτιμήσεις")}
            </Link>
            <Link
              href="/dashboard/settings"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[12.5px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Settings className="size-4" aria-hidden="true" />
              {t("Settings", "Ρυθμίσεις")}
            </Link>
            <Link
              href="/"
              role="menuitem"
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[12.5px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <ArrowUpRight className="size-4" aria-hidden="true" />
              {t("Back to website", "Επιστροφή στον ιστότοπο")}
            </Link>
          </div>
          <div className="border-t border-border p-1.5">
            <button
              type="button"
              role="menuitem"
              onClick={signOut}
              disabled={signingOut}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[12.5px] font-medium text-danger transition-colors hover:bg-danger-soft disabled:opacity-60"
            >
              <LogOut className="size-4" aria-hidden="true" />
              {signingOut ? t("Signing out…", "Αποσύνδεση…") : t("Sign out", "Αποσύνδεση")}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function Topbar({ onOpenMenu }: { onOpenMenu: () => void }) {
  const { t, lang } = useI18n();
  const pathname = usePathname();
  const current = findNavItem(pathname);

  return (
    <header className="sticky top-0 z-30 border-b border-border/70 glass">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label={t("Open navigation", "Άνοιγμα πλοήγησης")}
          className="grid size-9 shrink-0 place-items-center rounded-full border border-border bg-card/70 text-muted-foreground hover:text-foreground lg:hidden"
        >
          <Menu className="size-4" aria-hidden="true" />
        </button>

        <div className="min-w-0">
          <p className="truncate text-[13.5px] font-semibold tracking-[-0.01em]">
            {current?.label ? navText(current.label, lang) : t("Dashboard", "Πίνακας ελέγχου")}
          </p>
          <p className="hidden text-[10.5px] text-muted-foreground sm:block">
            {t("Student workspace", "Χώρος εργασίας μαθητή")}
          </p>
        </div>

        <span className="ml-1 hidden rounded-full border border-warning/25 bg-warning-soft px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.08em] text-warning md:inline-flex">
          {t("Demo", "Demo")}
        </span>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/dashboard/tutor"
            className={cn(
              "hidden items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3.5 py-2 text-[12px] font-semibold text-primary transition-colors hover:bg-primary/15 md:inline-flex",
            )}
          >
            <MessageSquareText className="size-3.5" aria-hidden="true" />
            {t("Ask StudyAI", "Ρώτα το StudyAI")}
            <ChevronRight className="size-3 opacity-60" aria-hidden="true" />
          </Link>
          <ThemeToggle />
          <LanguageToggle />
          <NotificationsMenu />
          <span className="mx-0.5 h-6 w-px bg-border" aria-hidden="true" />
          <ProfileMenu />
        </div>
      </div>
    </header>
  );
}
