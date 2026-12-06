"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Eye, EyeOff, LockKeyhole } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { useI18n } from "@/lib/i18n";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { validatePassword } from "@/lib/validation";

export function ResetPasswordForm() {
  const router = useRouter();
  const { t, lang } = useI18n();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);
  const [checking, setChecking] = useState(true);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setChecking(false);
      setReady(false);
      return;
    }

    let active = true;
    void (async () => {
      const { data } = await supabase.auth.getSession();
      if (!active) return;
      setReady(Boolean(data.session));
      setChecking(false);
    })();

    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;
      if (event === "PASSWORD_RECOVERY" || session) {
        setReady(true);
        setChecking(false);
      }
    });

    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    const nextErrors = {
      password: validatePassword(password, lang),
      confirm:
        confirm === password
          ? undefined
          : t("Passwords do not match.", "Οι κωδικοί πρόσβασης δεν ταιριάζουν."),
    };
    setErrors(nextErrors);
    if (nextErrors.password || nextErrors.confirm) return;

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setFormError(t("Password reset is unavailable in demo mode.", "Η επαναφορά κωδικού δεν είναι διαθέσιμη σε demo."));
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) {
        setFormError(error.message);
        return;
      }
      setDone(true);
      setTimeout(() => {
        router.push("/dashboard");
        router.refresh();
      }, 1200);
    } catch {
      setFormError(t("Something went wrong. Please try again.", "Κάτι πήγε στραβά. Δοκίμασε ξανά."));
    } finally {
      setLoading(false);
    }
  }

  if (checking) {
    return (
      <div className="py-8 text-center text-[13px] text-muted-foreground">
        {t("Checking reset link...", "Έλεγχος συνδέσμου επαναφοράς...")}
      </div>
    );
  }

  if (!ready) {
    return (
      <div className="text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-warning-soft text-warning">
          <LockKeyhole className="size-8" aria-hidden="true" />
        </span>
        <h1 className="mt-6 font-display text-[26px] font-bold tracking-[-0.035em]">
          {t("Reset link invalid or expired", "Ο σύνδεσμος δεν είναι έγκυρος")}
        </h1>
        <p className="mx-auto mt-2 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
          {t(
            "Please request a new password reset link.",
            "Ζήτησε νέο σύνδεσμο επαναφοράς κωδικού.",
          )}
        </p>
        <Link href="/forgot-password" className="mt-6 inline-flex text-[12.5px] font-semibold text-primary hover:underline">
          {t("Request new link", "Νέος σύνδεσμος")}
        </Link>
      </div>
    );
  }

  if (done) {
    return (
      <div className="text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-success-soft text-success">
          <CheckCircle2 className="size-8" aria-hidden="true" />
        </span>
        <h1 className="mt-6 font-display text-[26px] font-bold tracking-[-0.035em]">
          {t("Password updated", "Ο κωδικός ενημερώθηκε")}
        </h1>
        <p className="mx-auto mt-2 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
          {t("Your password has been changed. Redirecting...", "Ο κωδικός σου άλλαξε. Γίνεται ανακατεύθυνση...")}
        </p>
      </div>
    );
  }

  return (
    <div>
      <span className="grid size-11 place-items-center rounded-2xl bg-primary-soft text-primary">
        <LockKeyhole className="size-5" aria-hidden="true" />
      </span>
      <h1 className="mt-5 font-display text-[26px] font-bold tracking-[-0.035em]">
        {t("Set a new password", "Ορισμός νέου κωδικού")}
      </h1>
      <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
        {t("Choose a new password for your account.", "Διάλεξε νέο κωδικό για τον λογαριασμό σου.")}
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        {formError ? <Alert variant="danger">{formError}</Alert> : null}

        <Field label={t("New password", "Νέος κωδικός")} htmlFor="new-password" error={errors.password}>
          <div className="relative">
            <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input
              id="new-password"
              name="new-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder={t("At least 8 characters", "Τουλάχιστον 8 χαρακτήρες")}
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setErrors((current) => ({ ...current, password: undefined }));
              }}
              aria-invalid={Boolean(errors.password)}
              className="pl-10 pr-11"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? t("Hide password", "Απόκρυψη κωδικού") : t("Show password", "Εμφάνιση κωδικού")}
              className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {showPassword ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
            </button>
          </div>
        </Field>

        <Field label={t("Confirm new password", "Επιβεβαίωση νέου κωδικού")} htmlFor="confirm-new-password" error={errors.confirm}>
          <Input
            id="confirm-new-password"
            name="confirm-new-password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder={t("Repeat your password", "Επανάλαβε τον κωδικό")}
            value={confirm}
            onChange={(event) => {
              setConfirm(event.target.value);
              setErrors((current) => ({ ...current, confirm: undefined }));
            }}
            aria-invalid={Boolean(errors.confirm)}
          />
        </Field>

        <Button type="submit" size="lg" loading={loading} className="w-full">
          {loading ? t("Updating...", "Ενημέρωση...") : t("Update password", "Ενημέρωση κωδικού")}
        </Button>
      </form>
    </div>
  );
}
