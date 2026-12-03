import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { StudentProvider } from "@/components/providers/student-provider";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "Πίνακας ελέγχου",
    template: "%s · StudyAI",
  },
  description: "Ο χώρος μελέτης σου στο StudyAI.",
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <StudentProvider>
      <DashboardShell>{children}</DashboardShell>
    </StudentProvider>
  );
}
