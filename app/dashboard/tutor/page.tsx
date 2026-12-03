import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { ToolHeader } from "@/components/study-tools/tool-header";
import { TutorChat } from "@/components/study-tools/tutor-chat";

export const metadata: Metadata = {
  title: "Δάσκαλος AI",
  description: "Κάνε ερωτήσεις και πάρε καθοδηγημένες εξηγήσεις βήμα βήμα.",
};

export default function TutorPage() {
  return (
    <div className="space-y-5">
      <ToolHeader
        title="AI Tutor"
        description="A patient tutor that explains concepts step by step, adapts to your level and never makes you feel behind."
        icon={Sparkles}
        badge="Sample responses"
      />
      <TutorChat />
    </div>
  );
}
