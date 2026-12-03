"use client";

import { Alert } from "@/components/ui/alert";
import { useI18n } from "@/lib/i18n";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export function AuthDemoNotice({ staff = false }: { staff?: boolean }) {
  const { t } = useI18n();

  if (isSupabaseConfigured) {
    return (
      <Alert variant="info" title={t("Supabase connected", "Το Supabase είναι συνδεδεμένο")}>
        {t(
          "Credentials are verified by Supabase. Role-based authorization for staff workspaces is not part of this Phase 1 build.",
          "Τα στοιχεία σύνδεσης επαληθεύονται από το Supabase. Η εξουσιοδότηση με βάση τον ρόλο για τους χώρους προσωπικού δεν περιλαμβάνεται σε αυτή την έκδοση Phase 1.",
        )}
      </Alert>
    );
  }

  return (
    <Alert variant="warning" title={t("Phase 1 demo mode", "Λειτουργία demo Phase 1")}>
      {t(
        "Authentication is simulated in the browser — no credentials are sent or stored.",
        "Η αυθεντικοποίηση προσομοιώνεται στο πρόγραμμα περιήγησης — κανένα στοιχείο σύνδεσης δεν αποστέλλεται ούτε αποθηκεύεται.",
      )}{" "}
      {staff
        ? t(
            "Staff sign-in previews the student dashboard; staff workspaces arrive in Phase 2.",
            "Η σύνδεση προσωπικού ανοίγει προεπισκόπηση του πίνακα μαθητή· οι χώροι προσωπικού έρχονται στη Phase 2.",
          )
        : t(
            "Add your Supabase keys to enable real sign-in.",
            "Πρόσθεσε τα κλειδιά Supabase για να ενεργοποιήσεις την πραγματική σύνδεση.",
          )}
    </Alert>
  );
}
