import type { Metadata } from "next";
import { FileText } from "lucide-react";
import { LessonSummariser } from "@/components/study-tools/lesson-summariser";
import { ToolHeader } from "@/components/study-tools/tool-header";

export const metadata: Metadata = {
  title: "Σύνοψη μαθήματος",
  description: "Μετέτρεψε σημειώσεις σε καθαρές συνόψεις και σημεία επανάληψης.",
};

export default function SummariserPage() {
  return (
    <div className="space-y-5">
      <ToolHeader
        title="Lesson Summariser"
        description="Condense chapters, notes and documents into clear summaries, key terms and revision points."
        icon={FileText}
        tone="bg-teal-500/10 text-teal-600 dark:text-teal-400"
        badge="Sample summary"
      />
      <LessonSummariser />
    </div>
  );
}
