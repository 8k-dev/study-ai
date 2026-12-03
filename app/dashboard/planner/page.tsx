import type { Metadata } from "next";
import { CalendarDays } from "lucide-react";
import { StudyPlanner } from "@/components/study-tools/study-planner";
import { ToolHeader } from "@/components/study-tools/tool-header";

export const metadata: Metadata = {
  title: "Πρόγραμμα μελέτης",
  description: "Οργάνωσε εργασίες, διαγωνίσματα και χρόνο μελέτης.",
};

export default function PlannerPage() {
  return (
    <div className="space-y-5">
      <ToolHeader
        title="Study Planner"
        description="See your week at a glance, balance homework with revision, and keep every deadline in one calm place."
        icon={CalendarDays}
        tone="bg-rose-500/10 text-rose-600 dark:text-rose-400"
        badge="Saved locally"
      />
      <StudyPlanner />
    </div>
  );
}
