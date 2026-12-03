"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { AuthDemoNotice } from "@/components/auth/auth-demo-notice";
import { RoleSwitcher } from "@/components/auth/role-switcher";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { markDemoSession } from "@/lib/demo-auth";
import { useI18n } from "@/lib/i18n";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { validateEmail, validatePassword } from "@/lib/validation";
import type { AuthRole } from "@/types";

export function LoginForm({ role }: { role: AuthRole }) {
  const router = useRouter();
  const { t, lang } = useI18n();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  const copy: Record<
    AuthRole,
    {
      title: string;
      description: string;
      emailPlaceholder: string;
      demoEmail: string;
      accessLabel: string;
    }
  > = {
    student: {
      title: t("Welcome back", "Καλώς ήρθες ξανά"),
      description: t(
        "Sign in to your personal learning space.",
        "Συνδέσου στον προσωπικό σου χώρο μάθησης.",
      ),
      emailPlaceholder: "you@school.edu",
      demoEmail: "nikos.p@aegeanacademy.edu.gr",
      accessLabel: t("Student access", "Πρόσβαση μαθητή"),
    },
    teacher: {
      title: t("Teacher sign in", "Σύνδεση εκπαιδευτικού"),
      description: t(
        "Bring StudyAI into your classroom and follow student progress.",
        "Φέρε το StudyAI στην τάξη σας και παρακολουθήστε την πρόοδο των μαθητών.",
      ),
      emailPlaceholder: "teacher@school.edu",
      demoEmail: "m.andreou@aegeanacademy.edu.gr",
      accessLabel: t("Teacher access", "Πρόσβαση εκπαιδευτικού"),
    },
    admin: {
      title: t("Administrator sign in", "Σύνδεση διαχειριστή"),
      description: t(
        "Manage your school's StudyAI workspace and student access.",
        "Διαχειριστείτε τον χώρο StudyAI του σχολείου σας και την πρόσβαση των μαθητών.",
      ),
      emailPlaceholder: "admin@school.edu",
      demoEmail: "admin@aegeanacademy.edu.gr",
      accessLabel: t("Administrator access", "Πρόσβαση διαχειριστή"),
    },
  };

  const labels = copy[role];

  function fillDemo() {
    setEmail(labels.demoEmail);
    setPassword("studyai-demo");
    setErrors({});
    setFormError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    const nextErrors = {
      email: validateEmail(email, lang),
      password: validatePassword(password, lang),
    };
    setErrors(nextErrors);
    if (nextErrors.email || nextErrors.password) return;

    setLoading(true);
    try {
      const supabase = getSupabaseBrowserClient();

      if (supabase) {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) {
          setFormError(error.message);
          return;
        }
      } else {
        // Demo mode only: simulate latency, then mark a local session flag.
        await new Promise((resolve) => setTimeout(resolve, 850));
        markDemoSession(role, email.trim());
      }

      const next =
        typeof window !== "undefined"
          ? new URLSearchParams(window.location.search).get("next")
          : null;
      router.push(next && next.startsWith("/") ? next : "/dashboard");
      router.refresh();
    } catch {
      setFormError(
        t(
          "We could not sign you in. Please check your connection and try again.",
          "Δεν μπορέσαμε να σε συνδέσουμε. Έλεγξε τη σύνδεσή σου και δοκίμασε ξανά.",
        ),
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <span className="grid size-11 place-items-center rounded-2xl bg-primary-soft text-primary">
          {role === "student" ? (
            <Mail className="size-5" aria-hidden="true" />
          ) : (
            <LockKeyhole className="size-5" aria-hidden="true" />
          )}
        </span>
        <span className="rounded-full border border-border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
          {labels.accessLabel}
        </span>
      </div>

      <h1 className="mt-5 font-display text-[26px] font-bold tracking-[-0.035em]">
        {labels.title}
      </h1>
      <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
        {labels.description}
      </p>

      <div className="mt-6">
        <RoleSwitcher />
      </div>

      <div className="mt-4">
        <AuthDemoNotice staff={role !== "student"} />
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        {formError ? <Alert variant="danger">{formError}</Alert> : null}

        <Field label={t("Email address", "Διεύθυνση email")} htmlFor="email" error={errors.email}>
          <div className="relative">
            <Mail
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder={labels.emailPlaceholder}
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setErrors((current) => ({ ...current, email: undefined }));
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className="pl-10"
            />
          </div>
        </Field>

        <Field
          label={t("Password", "Κωδικός πρόσβασης")}
          htmlFor="password"
          error={errors.password}
        >
          <div className="relative">
            <LockKeyhole
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder={t("At least 8 characters", "Τουλάχιστον 8 χαρακτήρες")}
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setErrors((current) => ({ ...current, password: undefined }));
              }}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : undefined}
              className="pl-10 pr-11"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={
                showPassword
                  ? t("Hide password", "Απόκρυψη κωδικού")
                  : t("Show password", "Εμφάνιση κωδικού")
              }
              className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {showPassword ? (
                <EyeOff className="size-4" aria-hidden="true" />
              ) : (
                <Eye className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </Field>

        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={fillDemo}
            className="text-[12px] font-medium text-primary underline-offset-4 hover:underline"
          >
            {t("Fill demo details", "Συμπλήρωσε στοιχεία demo")}
          </button>
          <Link
            href="/forgot-password"
            className="text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            {t("Forgot password?", "Ξέχασες τον κωδικό;")}
          </Link>
        </div>

        <Button type="submit" size="lg" loading={loading} className="w-full">
          {loading ? t("Signing in…", "Σύνδεση…") : t("Sign in", "Σύνδεση")}
          {!loading ? <ArrowRight className="size-4" aria-hidden="true" /> : null}
        </Button>
        <p aria-live="polite" className="sr-only">
          {loading ? t("Signing in, please wait.", "Γίνεται σύνδεση, περίμενε λίγο.") : ""}
        </p>
      </form>

      <div className="mt-6 space-y-3 border-t border-border pt-5 text-center text-[12px] text-muted-foreground">
        <p>
          {t("New to StudyAI?", "Πρώτη φορά στο StudyAI;")}{" "}
          <Link href="/register" className="font-semibold text-primary hover:underline">
            {t("Activate your invitation", "Ενεργοποίησε την πρόσκλησή σου")}
          </Link>
        </p>
        <p>
          {t("Have a school code?", "Έχεις κωδικό σχολείου;")}{" "}
          <Link href="/login/school" className="font-semibold text-primary hover:underline">
            {t("Enter it here", "Βάλε τον εδώ")}
          </Link>
        </p>
      </div>
    </div>
  );
}
