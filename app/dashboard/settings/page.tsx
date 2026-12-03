import type { Metadata } from "next";
import { Settings } from "lucide-react";
import { SettingsForm } from "@/components/settings/settings-form";
import { ToolHeader } from "@/components/study-tools/tool-header";

export const metadata: Metadata = {
  title: "Ρυθμίσεις",
  description: "Διαχειρίσου το προφίλ και τις προτιμήσεις σου.",
};

export default function SettingsPage() {
  return (
    <div className="space-y-5">
      <ToolHeader
        title="Settings"
        description="Shape StudyAI around your school, your curriculum and the way you like to study."
        icon={Settings}
        badge="Saved locally"
      />
      <SettingsForm />
    </div>
  );
}
