import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { BookOpen, ClipboardCheck, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentProfile } from "@/lib/auth/server";
import { getLang } from "@/lib/i18n/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = { title: "Εκπαιδευτικός" };

export default async function TeacherDashboardPage() {
  const lang = await getLang();
  const el = lang === "el";
  const profile = await getCurrentProfile();

  if (isSupabaseConfigured && (!profile || (profile.role !== "teacher" && profile.role !== "admin"))) {
    redirect("/dashboard");
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight">
          {el ? "Χώρος εκπαιδευτικού" : "Teacher workspace"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {el
            ? "Επισκόπηση τάξης, εργασιών και προόδου μαθητών. (Phase 2 foundation)"
            : "Class, assignment, and student progress overview. (Phase 2 foundation)"}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base"><Users className="size-4 text-primary" />{el ? "Τάξεις" : "Classes"}</CardTitle>
            <CardDescription>{el ? "Οι τάξεις σου" : "Your classes"}</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">{el ? "Διαχείριση τάξεων και μαθητών (επόμενο βήμα)." : "Manage classes and students (next step)."}</CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base"><ClipboardCheck className="size-4 text-primary" />{el ? "Αναθέσεις" : "Assignments"}</CardTitle>
            <CardDescription>{el ? "Εργασίες & κουίζ" : "Homework & quizzes"}</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">{el ? "Δημιουργία και παρακολούθηση αναθέσεων." : "Create and track assignments."}</CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base"><BookOpen className="size-4 text-primary" />{el ? "Πρόοδος" : "Progress"}</CardTitle>
            <CardDescription>{el ? "Επισκόπηση μαθητών" : "Student overview"}</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">{el ? "Συγκεντρωτική εικόνα προόδου με σεβασμό στο απόρρητο." : "Aggregated progress view with privacy in mind."}</CardContent>
        </Card>
      </div>
    </div>
  );
}
