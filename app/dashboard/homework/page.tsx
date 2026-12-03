import type { Metadata } from "next";
import { ScanLine } from "lucide-react";
import { HomeworkHelper } from "@/components/study-tools/homework-helper";
import { ToolHeader } from "@/components/study-tools/tool-header";

export const metadata: Metadata = {
  title: "Βοηθός εργασιών",
  description: "Ανέβασε μια άσκηση και πάρε καθοδήγηση, όχι μόνο την απάντηση.",
};

export default function HomeworkPage() {
  return (
    <div className="space-y-5">
      <ToolHeader
        title="Homework Helper"
        description="Upload a problem and learn how to solve it. StudyAI explains the method instead of simply handing over an answer."
        icon={ScanLine}
        tone="bg-violet-500/10 text-violet-600 dark:text-violet-400"
        badge="Sample explanation"
      />
      <HomeworkHelper />
    </div>
  );
}
