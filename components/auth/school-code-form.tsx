"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowRight, Building2, KeyRound, ShieldCheck } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { useI18n } from "@/lib/i18n";
import { normaliseAccessCode, validateAccessCode } from "@/lib/validation";

const demoSchools: Record<string, string> = {
  ATHENS: "Aegean Academy",
  LYCEE1: "Lyceum of Athens",
  NORTH1: "Northgate International",
};

export function SchoolCodeForm() {
  const router = useRouter();
  const { t, lang } = useI18n();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const school = demoSchools[code];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateAccessCode(code, lang);
    setError(validation ?? "");
    if (validation) return;

    setLoading(true);
    // Phase 1 demo: codes are validated client-side against sample schools.
    await new Promise((resolve) => setTimeout(resolve, 900));
    router.push(`/register?code=${encodeURIComponent(code)}`);
  }

  return (
    <div>
      <span className="grid size-11 place-items-center rounded-2xl bg-primary-soft text-primary">
        <KeyRound className="size-5" aria-hidden="true" />
      </span>
      <h1 className="mt-5 font-display text-[26px] font-bold tracking-[-0.035em]">
        {t("Enter your school code", "Βάλε τον κωδικό του σχολείου σου")}
      </h1>
      <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
        {t(
          "Your school code connects you to the right classes, curriculum and teachers. It is usually shared by your school administrator.",
          "Ο κωδικός του σχολείου σου σε συνδέει με τις σωστές τάξεις, το πρόγραμμα σπουδών και τους εκπαιδευτικούς. Συνήθως τον δίνει ο διαχειριστής του σχολείου σου.",
        )}
      </p>

      <div className="mt-6">
        <Alert variant="info" title={t("Phase 1 demo", "Demo Phase 1")}>
          {t(
            "School codes are checked against sample data in the browser. Real code verification will be handled securely by Supabase.",
            "Οι κωδικοί σχολείων ελέγχονται με δειγματικά δεδομένα στο πρόγραμμα περιήγησης. Η πραγματική επαλήθευση κωδικών θα γίνεται με ασφάλεια από το Supabase.",
          )}
        </Alert>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <Field
          label={t("School access code", "Κωδικός πρόσβασης σχολείου")}
          htmlFor="school-code"
          error={error}
          hint={t("6 letters or numbers, for example ATHENS", "6 γράμματα ή αριθμοί, για παράδειγμα ATHENS")}
        >
          <Input
            id="school-code"
            name="school-code"
            type="text"
            inputMode="text"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            maxLength={6}
            placeholder="ATHENS"
            value={code}
            onChange={(event) => {
              setCode(normaliseAccessCode(event.target.value));
              setError("");
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "school-code-error" : "school-code-hint"}
            className="h-14 text-center font-mono text-lg font-semibold uppercase tracking-[0.4em] placeholder:tracking-[0.4em] placeholder:text-muted-foreground/40"
          />
        </Field>

        <div aria-live="polite" className="min-h-5">
          {school ? (
            <p className="flex items-center justify-center gap-2 text-[12px] font-medium text-success">
              <Building2 className="size-3.5" aria-hidden="true" />
              {school} · {t("sample school", "δειγματικό σχολείο")}
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setCode("ATHENS")}
              className="mx-auto block text-[11.5px] font-medium text-primary underline-offset-4 hover:underline"
            >
              {t("Use demo code ATHENS", "Χρησιμοποίησε τον κωδικό demo ATHENS")}
            </button>
          )}
        </div>

        <Button type="submit" size="lg" loading={loading} className="w-full">
          {loading
            ? t("Finding your school…", "Αναζήτηση του σχολείου σου…")
            : t("Continue", "Συνέχεια")}
          {!loading ? <ArrowRight className="size-4" aria-hidden="true" /> : null}
        </Button>
      </form>

      <div className="mt-4 flex items-start gap-2 rounded-xl bg-muted/60 p-3 text-[11px] leading-relaxed text-muted-foreground">
        <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-success" aria-hidden="true" />
        {t(
          "Codes are scoped to a single school and can be rotated by your administrator at any time.",
          "Οι κωδικοί αφορούν ένα μόνο σχολείο και ο διαχειριστής του σχολείου σου μπορεί να τους αλλάξει οποιαδήποτε στιγμή.",
        )}
      </div>

      <div className="mt-6 space-y-3 border-t border-border pt-5 text-center text-[12px] text-muted-foreground">
        <p>
          {t("Already have an account?", "Έχεις ήδη λογαριασμό;")}{" "}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            {t("Student sign in", "Σύνδεση μαθητή")}
          </Link>
        </p>
        <p>
          {t("School administrator?", "Είσαι διαχειριστής σχολείου;")}{" "}
          <Link href="/login/admin" className="font-semibold text-primary hover:underline">
            {t("Administrator portal", "Πύλη διαχειριστή")}
          </Link>
        </p>
      </div>
    </div>
  );
}
