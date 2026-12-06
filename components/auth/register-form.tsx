"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  LockKeyhole,
  Mail,
  User,
} from "lucide-react";
import { AuthDemoNotice } from "@/components/auth/auth-demo-notice";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/switch";
import { markDemoSession } from "@/lib/demo-auth";
import { useI18n } from "@/lib/i18n";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import {
  normaliseAccessCode,
  validateAccessCode,
  validateEmail,
  validatePassword,
  validateRequired,
} from "@/lib/validation";

interface RegisterFormProps {
  initialCode?: string;
}

type Errors = Partial<
  Record<
    "firstName" | "lastName" | "email" | "code" | "password" | "confirm" | "terms",
    string
  >
>;

function strength(password: string) {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password) || /[^A-Za-z0-9]/.test(password)) score += 1;
  return Math.min(score, 4);
}

export function RegisterForm({ initialCode = "" }: RegisterFormProps) {
  const router = useRouter();
  const { t, lang } = useI18n();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState(normaliseAccessCode(initialCode));
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<"demo" | "supabase" | null>(null);

  const passwordScore = useMemo(() => strength(password), [password]);

  const strengthLabels = [
    t("Very weak", "Πολύ αδύναμος"),
    t("Weak", "Αδύναμος"),
    t("Fair", "Μέτριος"),
    t("Good", "Καλός"),
    t("Strong", "Ισχυρός"),
  ];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

        const nextErrors: Errors = {
      firstName: validateRequired(firstName, t("First name", "Όνομα"), lang),
      lastName: validateRequired(lastName, t("Last name", "Επίθετο"), lang),
      email: validateEmail(email, lang),
      code: code.trim() ? validateAccessCode(code, lang) : undefined,
      password: validatePassword(password, lang),
      confirm:
        confirm === password
          ? undefined
          : t("Passwords do not match.", "Οι κωδικοί πρόσβασης δεν ταιριάζουν."),
      terms: accepted
        ? undefined
        : t(
            "Please accept the terms to continue.",
            "Αποδέξου τους όρους για να συνεχίσεις.",
          ),
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    setLoading(true);
    try {
      const supabase = getSupabaseBrowserClient();
      if (supabase) {
        const { error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              first_name: firstName.trim(),
              last_name: lastName.trim(),
              ...(code.trim() ? { school_code: code.trim().toUpperCase() } : {}),
            },
            emailRedirectTo:
              typeof window !== "undefined" ? `${window.location.origin}/login` : undefined,
          },
        });
        if (error) {
          setFormError(error.message);
          return;
        }
        setSuccess("supabase");
      } else {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        markDemoSession("student", email.trim());
        try {
          const key = "studyai.student-profile";
          const existing = window.localStorage.getItem(key);
          window.localStorage.setItem(
            key,
            JSON.stringify({
              ...(existing ? JSON.parse(existing) : {}),
              firstName: firstName.trim(),
              lastName: lastName.trim(),
              email: email.trim(),
            }),
          );
        } catch {
          // Profile personalisation is best-effort in demo mode.
        }
        setSuccess("demo");
      }
    } catch {
      setFormError(
        t(
          "We could not create your account. Please try again.",
          "Δεν μπορέσαμε να δημιουργήσουμε τον λογαριασμό σου. Δοκίμασε ξανά.",
        ),
      );
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="animate-fade-up text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-success-soft text-success">
          <CheckCircle2 className="size-8" aria-hidden="true" />
        </span>
        <h1 className="mt-6 font-display text-[26px] font-bold tracking-[-0.035em]">
          {success === "demo"
            ? t(`Welcome, ${firstName || "student"}!`, `Καλώς ήρθες, ${firstName || "μαθητή"}!`)
            : t("Check your inbox", "Έλεγξε τα εισερχόμενά σου")}
        </h1>
        <p className="mx-auto mt-2 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
          {success === "demo"
            ? t(
                "Your demo account is ready. Step into your learning space to explore every study tool.",
                "Ο δοκιμαστικός σου λογαριασμός είναι έτοιμος. Μπες στον χώρο μάθησής σου και εξερεύνησε όλα τα εργαλεία μελέτης.",
              )
            : t(
                "We sent a confirmation link to your email address. Confirm it to activate your StudyAI account.",
                "Στείλαμε έναν σύνδεσμο επιβεβαίωσης στη διεύθυνση email σου. Επιβεβαίωσέ τον για να ενεργοποιήσεις τον λογαριασμό σου στο StudyAI.",
              )}
        </p>
        <div className="mt-6 space-y-3">
          {success === "demo" ? (
            <Button size="lg" className="w-full" onClick={() => router.push("/dashboard")}>
              {t("Open my dashboard", "Άνοιξε τον χώρο μου")}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          ) : null}
          <Link
            href="/login"
            className="block text-[12px] font-medium text-muted-foreground hover:text-foreground"
          >
            {t("Go to sign in", "Πήγαινε στη σύνδεση")}
          </Link>
        </div>
        <p className="mt-6 rounded-xl bg-muted p-3 text-[10.5px] leading-relaxed text-muted-foreground">
          {success === "demo"
            ? t(
                "Demo account only — no real account was created and no data leaves your browser.",
                "Μόνο δοκιμαστικός λογαριασμός — δεν δημιουργήθηκε πραγματικός λογαριασμός και κανένα δεδομένο δεν φεύγει από το πρόγραμμα περιήγησής σου.",
              )
            : t(
                "No email arrived? Check your spam folder or contact your school administrator.",
                "Δεν ήρθε email; Έλεγξε τον φάκελο ανεπιθύμητης αλληλογραφίας ή επικοινώνησε με τον διαχειριστή του σχολείου σου.",
              )}
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <span className="grid size-11 place-items-center rounded-2xl bg-primary-soft text-primary">
          <GraduationCap className="size-5" aria-hidden="true" />
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
          <Check className="size-3 text-success" aria-hidden="true" />
          {t("Free account", "Δωρεάν λογαριασμός")}
        </span>
      </div>

      <h1 className="mt-5 font-display text-[26px] font-bold tracking-[-0.035em]">
        {t("Create your account", "Δημιούργησε τον λογαριασμό σου")}
      </h1>
      <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
        {t(
          "Your school has invited you to StudyAI. Set up your student account in under a minute.",
          "Το σχολείο σου σε προσκάλεσε στο StudyAI. Στήσε τον μαθητικό σου λογαριασμό σε λιγότερο από ένα λεπτό.",
        )}
      </p>

      <div className="mt-4">
        <AuthDemoNotice />
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        {formError ? <Alert variant="danger">{formError}</Alert> : null}

        <div className="grid grid-cols-2 gap-3">
          <Field
            label={t("First name", "Όνομα")}
            htmlFor="firstName"
            error={errors.firstName}
          >
            <div className="relative">
              <User
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                id="firstName"
                autoComplete="given-name"
                placeholder="Nikos"
                value={firstName}
                onChange={(event) => {
                  setFirstName(event.target.value);
                  setErrors((current) => ({ ...current, firstName: undefined }));
                }}
                aria-invalid={Boolean(errors.firstName)}
                className="pl-10"
              />
            </div>
          </Field>
          <Field
            label={t("Last name", "Επίθετο")}
            htmlFor="lastName"
            error={errors.lastName}
          >
            <Input
              id="lastName"
              autoComplete="family-name"
              placeholder="Papadopoulos"
              value={lastName}
              onChange={(event) => {
                setLastName(event.target.value);
                setErrors((current) => ({ ...current, lastName: undefined }));
              }}
              aria-invalid={Boolean(errors.lastName)}
            />
          </Field>
        </div>

        <Field
          label={t("Email address", "Διεύθυνση email")}
          htmlFor="reg-email"
          error={errors.email}
        >
          <div className="relative">
            <Mail
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id="reg-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@school.edu"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setErrors((current) => ({ ...current, email: undefined }));
              }}
              aria-invalid={Boolean(errors.email)}
              className="pl-10"
            />
          </div>
        </Field>

        <Field
          label={t("School access code (optional)", "Κωδικός σχολείου (προαιρετικό)")}
          htmlFor="reg-code"
          error={errors.code}
          hint={t(
            "If your school gave you a code, enter it here. Otherwise you can skip this.",
            "Αν το σχολείο σου σου έδωσε κωδικό, βάλε τον εδώ. Διαφορετικά μπορείς να το παραλείψεις.",
          )}
        >
          <Input
            id="reg-code"
            autoComplete="off"
            spellCheck={false}
            maxLength={6}
            placeholder="ATHENS"
            value={code}
            onChange={(event) => {
              setCode(normaliseAccessCode(event.target.value));
              setErrors((current) => ({ ...current, code: undefined }));
            }}
            aria-invalid={Boolean(errors.code)}
            className="font-mono uppercase tracking-[0.24em]"
          />
        </Field>

        <Field
          label={t("Password", "Κωδικός πρόσβασης")}
          htmlFor="reg-password"
          error={errors.password}
        >
          <div className="relative">
            <LockKeyhole
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id="reg-password"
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
              aria-label={
                showPassword
                  ? t("Hide password", "Απόκρυψη κωδικού")
                  : t("Show password", "Εμφάνιση κωδικού")
              }
              className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              {showPassword ? (
                <EyeOff className="size-4" aria-hidden="true" />
              ) : (
                <Eye className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
          {password ? (
            <div className="pt-1.5">
              <div className="flex gap-1" aria-hidden="true">
                {[0, 1, 2, 3].map((index) => (
                  <span
                    key={index}
                    className={
                      index < passwordScore
                        ? passwordScore >= 3
                          ? "h-1 flex-1 rounded-full bg-success"
                          : "h-1 flex-1 rounded-full bg-warning"
                        : "h-1 flex-1 rounded-full bg-border"
                    }
                  />
                ))}
              </div>
              <p className="mt-1 text-[10.5px] text-muted-foreground">
                {t("Strength:", "Ισχύς:")}{" "}
                {strengthLabels[passwordScore]}
              </p>
            </div>
          ) : null}
        </Field>

        <Field
          label={t("Confirm password", "Επιβεβαίωση κωδικού")}
          htmlFor="confirm-password"
          error={errors.confirm}
        >
          <Input
            id="confirm-password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder={t("Repeat your password", "Επανάλαβε τον κωδικό σου")}
            value={confirm}
            onChange={(event) => {
              setConfirm(event.target.value);
              setErrors((current) => ({ ...current, confirm: undefined }));
            }}
            aria-invalid={Boolean(errors.confirm)}
          />
        </Field>

        <div className="space-y-1">
          <div className="flex items-start gap-2.5">
            <Checkbox
              id="terms"
              checked={accepted}
              onCheckedChange={(value) => {
                setAccepted(value);
                setErrors((current) => ({ ...current, terms: undefined }));
              }}
              label={t(
                "Accept student terms and privacy notice",
                "Αποδοχή όρων για μαθητές και ενημέρωσης απορρήτου",
              )}
            />
            <label htmlFor="terms" className="text-[12px] leading-relaxed text-muted-foreground">
              {t(
                "I accept the terms and privacy notice.",
                "Αποδέχομαι τους όρους και την πολιτική απορρήτου.",
              )}
            </label>
          </div>
          {errors.terms ? (
            <p role="alert" className="text-xs font-medium text-danger">
              {errors.terms}
            </p>
          ) : null}
        </div>

        <Button type="submit" size="lg" loading={loading} className="w-full">
          {loading
            ? t("Creating account…", "Δημιουργία λογαριασμού…")
            : t("Create my account", "Δημιούργησε τον λογαριασμό μου")}
          {!loading ? <ArrowRight className="size-4" aria-hidden="true" /> : null}
        </Button>
      </form>

      <div className="mt-6 border-t border-border pt-5 text-center text-[12px] text-muted-foreground">
        {t("Already have an account?", "Έχεις ήδη λογαριασμό;")}{" "}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          {t("Sign in", "Συνδέσου")}
        </Link>
      </div>
    </div>
  );
}
