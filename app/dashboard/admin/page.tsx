import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Building2, Shield, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentProfile } from "@/lib/auth/server";
import { getLang } from "@/lib/i18n/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = { title: "Διαχείριση" };

export default async function AdminDashboardPage() {
  const lang = await getLang();
  const el = lang === "el";
  const profile = await getCurrentProfile();

  if (isSupabaseConfigured && (!profile || profile.role !== "admin")) {
    redirect("/dashboard");
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight">
          {el ? "Χώρος διαχειριστή" : "Administrator workspace"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {el
            ? "Βασική διαχείριση σχολείου, πρόσβασης και ρόλων. (Phase 2 foundation)"
            : "Basic school, access, and role management. (Phase 2 foundation)"}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base"><Building2 className="size-4 text-primary" />{el ? "Σχολείο" : "School"}</CardTitle>
            <CardDescription>{profile?.school || (el ? "Δεν έχει οριστεί" : "Not set")}</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">{el ? "Διαχείριση κωδικών πρόσβασης και προφίλ σχολείου." : "Manage access codes and school profile."}</CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base"><Users className="size-4 text-primary" />{el ? "Χρήστες" : "Users"}</CardTitle>
            <CardDescription>{el ? "Μαθητές & προσωπικό" : "Students & staff"}</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">{el ? "Προβολή και ανάθεση ρόλων (επόμενο βήμα)." : "View and assign roles (next step)."}</CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base"><Shield className="size-4 text-primary" />{el ? "Πολιτικές" : "Policies"}</CardTitle>
            <CardDescription>RLS / Supabase</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">{el ? "Η ασφάλεια δεδομένων εφαρμόζεται μέσω Supabase RLS." : "Data security enforced through Supabase RLS."}</CardContent>
        </Card>
      </div>
    </div>
  );
}
