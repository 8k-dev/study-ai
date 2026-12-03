import {
  CalendarDays,
  FileText,
  LayoutDashboard,
  Layers,
  ListChecks,
  ScanLine,
  Settings,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { Lang } from "@/lib/i18n/config";

export interface LocalizedText {
  en: string;
  el: string;
}

export function navText(text: LocalizedText | undefined, lang: Lang) {
  if (!text) return "";
  return lang === "el" ? text.el : text.en;
}

export interface NavItem {
  href: string;
  label: LocalizedText;
  shortLabel?: LocalizedText;
  icon: LucideIcon;
  description?: LocalizedText;
}

export const learnNav: NavItem[] = [
  {
    href: "/dashboard",
    label: { en: "Home", el: "Αρχική" },
    icon: LayoutDashboard,
    description: { en: "Your overview", el: "Η επισκόπησή σου" },
  },
  {
    href: "/dashboard/tutor",
    label: { en: "AI Tutor", el: "Δάσκαλος AI" },
    icon: Sparkles,
    description: { en: "Ask anything, step by step", el: "Ρώτα ό,τι θέλεις, βήμα βήμα" },
  },
  {
    href: "/dashboard/homework",
    label: { en: "Homework Helper", el: "Βοηθός εργασιών" },
    shortLabel: { en: "Homework", el: "Εργασίες" },
    icon: ScanLine,
    description: { en: "Guided help for every problem", el: "Καθοδήγηση για κάθε άσκηση" },
  },
  {
    href: "/dashboard/quiz",
    label: { en: "Quiz Generator", el: "Δημιουργία κουίζ" },
    shortLabel: { en: "Quiz", el: "Κουίζ" },
    icon: ListChecks,
    description: { en: "Practise and get feedback", el: "Εξασκήσου και δες την πρόοδό σου" },
  },
  {
    href: "/dashboard/summariser",
    label: { en: "Lesson Summariser", el: "Σύνοψη μαθήματος" },
    shortLabel: { en: "Summarise", el: "Σύνοψη" },
    icon: FileText,
    description: { en: "Turn notes into clarity", el: "Μετέτρεψε τις σημειώσεις σε γνώση" },
  },
  {
    href: "/dashboard/flashcards",
    label: { en: "Flashcards", el: "Κάρτες μνήμης" },
    icon: Layers,
    description: { en: "Review with active recall", el: "Επανάληψη με ενεργητική ανάκληση" },
  },
];

export const organiseNav: NavItem[] = [
  {
    href: "/dashboard/planner",
    label: { en: "Study Planner", el: "Πρόγραμμα μελέτης" },
    icon: CalendarDays,
    description: { en: "Plan your week", el: "Οργάνωσε την εβδομάδα σου" },
  },
];

export const accountNav: NavItem[] = [
  {
    href: "/dashboard/settings",
    label: { en: "Settings", el: "Ρυθμίσεις" },
    icon: Settings,
    description: { en: "Profile and preferences", el: "Προφίλ και προτιμήσεις" },
  },
];

export const allNav = [...learnNav, ...organiseNav, ...accountNav];

export function findNavItem(pathname: string): NavItem | undefined {
  return allNav.find((item) =>
    item.href === "/dashboard" ? pathname === item.href : pathname.startsWith(item.href),
  );
}
