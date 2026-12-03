import type { Metadata } from "next";
import { Layers } from "lucide-react";
import { Flashcards } from "@/components/study-tools/flashcards";
import { ToolHeader } from "@/components/study-tools/tool-header";

export const metadata: Metadata = {
  title: "Κάρτες μνήμης",
  description: "Επανάλαβε με κάρτες μνήμης και ενεργητική ανάκληση.",
};

export default function FlashcardsPage() {
  return (
    <div className="space-y-5">
      <ToolHeader
        title="Flashcards"
        description="Review with active recall. Flip each card, be honest about what you knew, and revisit the rest."
        icon={Layers}
        tone="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
        badge="Demo decks"
      />
      <Flashcards />
    </div>
  );
}
