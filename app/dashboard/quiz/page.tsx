import type { Metadata } from "next";
import { ListChecks } from "lucide-react";
import { QuizGenerator } from "@/components/study-tools/quiz-generator";
import { ToolHeader } from "@/components/study-tools/tool-header";

export const metadata: Metadata = {
  title: "Δημιουργία κουίζ",
  description: "Δημιούργησε κουίζ εξάσκησης και έλεγξε τις γνώσεις σου.",
};

export default function QuizPage() {
  return (
    <div className="space-y-5">
      <ToolHeader
        title="Quiz Generator"
        description="Turn any subject into a focused practice quiz. Answer, get instant feedback, and learn from clear explanations."
        icon={ListChecks}
        tone="bg-amber-500/10 text-amber-600 dark:text-amber-400"
        badge="Demo question bank"
      />
      <QuizGenerator />
    </div>
  );
}
