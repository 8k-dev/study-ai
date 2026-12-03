"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowLeft, Mail, MailCheck } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { useI18n } from "@/lib/i18n";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { validateEmail } from "@/lib/validation";

export function ForgotPasswordForm() {
  const { t, lang } = useI18n();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateEmail(email, lang);
    setError(validation ?? "");
    if (validation) return;

    setLoading(true);
    setFormError("");
    try {
      const supabase = getSupabaseBrowserClient();
      if (supabase) {
        const { error: resetError } = await supabase.auth.resetPasswordForEmail(
          email.trim(),
          {
            redirectTo:
              typeof window !== "undefined"
                ? `${window.location.origin}/login`
                : undefined,
          },
        );
        if (resetError) {
          setFormError(resetError.message);
          return;
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 900));
      }
      setSent(true);
    } catch {
      setFormError(t("Something went wrong. Please try again.", "Κάτι πήγε στραβά. Δοκίμασε ξανά."));
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <div className="text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-success-soft text-success">
          <MailCheck className="size-8" aria-hidden="true" />
        </span>
        <h1 className="mt-6 font-display text-[26px] font-bold tracking-[-0.035em]">
          {t("Check your email", "Έλεγξε το email σου")}
        </h1>
        <p className="mx-auto mt-2 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
          {t("If an account exists for", "Αν υπάρχει λογαριασμός για το")}{" "}
          <span className="font-medium text-foreground">{email}</span>
          {t(
            ", you will receive a password reset link shortly.",
            ", θα λάβεις σύντομα σύνδεσμο επαναφοράς κωδικού.",
          )}
        </p>
        <p className="mt-4 rounded-xl bg-warning-soft p-3 text-[11px] leading-relaxed text-warning">
          {t(
            "Demo mode: no email is actually sent until Supabase is configured.",
            "Λειτουργία demo: δεν αποστέλλεται πραγματικό email μέχρι να ρυθμιστεί το Supabase.",
          )}
        </p>
        <Link
          href="/login"
          className="mt-6 inline-flex items-center gap-2 text-[12.5px] font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          {t("Back to sign in", "Επιστροφή στη σύνδεση")}
        </Link>
      </div>
    );
  }

  return (
    <div>
      <span className="grid size-11 place-items-center rounded-2xl bg-primary-soft text-primary">
        <Mail className="size-5" aria-hidden="true" />
      </span>
      <h1 className="mt-5 font-display text-[26px] font-bold tracking-[-0.035em]">
        {t("Reset your password", "Επαναφορά κωδικού πρόσβασης")}
      </h1>
      <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
        {t(
          "Enter the email address linked to your StudyAI account and we'll send you a secure reset link.",
          "Γράψε τη διεύθυνση email που είναι συνδεδεμένη με τον λογαριασμό σου στο StudyAI και θα σου στείλουμε έναν ασφαλή σύνδεσμο επαναφοράς.",
        )}
      </p>

      <div className="mt-6">
        <Alert
          variant="info"
          title={t("Frontend-only in Phase 1", "Μόνο frontend στην Phase 1")}
        >
          {t(
            "The reset flow is prepared for Supabase. In demo mode no email is sent and no account is checked.",
            "Η ροή επαναφοράς είναι έτοιμη για το Supabase. Στη λειτουργία demo δεν αποστέλλεται email και δεν ελέγχεται κανένας λογαριασμός.",
          )}
        </Alert>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        {formError ? <Alert variant="danger">{formError}</Alert> : null}
        <Field
          label={t("Email address", "Διεύθυνση email")}
          htmlFor="reset-email"
          error={error}
        >
          <div className="relative">
            <Mail
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id="reset-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@school.edu"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError("");
              }}
              aria-invalid={Boolean(error)}
              className="pl-10"
            />
          </div>
        </Field>
        <Button type="submit" size="lg" loading={loading} className="w-full">
          {loading
            ? t("Sending link…", "Αποστολή συνδέσμου…")
            : t("Send reset link", "Αποστολή συνδέσμου επαναφοράς")}
        </Button>
      </form>

      <Link
        href="/login"
        className="mt-6 inline-flex items-center gap-2 text-[12.5px] font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        {t("Back to sign in", "Επιστροφή στη σύνδεση")}
      </Link>
    </div>
  );
}
