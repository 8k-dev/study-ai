"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  BellRing,
  Check,
  CircleUserRound,
  GraduationCap,
  Languages,
  Laptop,
  Moon,
  RotateCcw,
  Save,
  ShieldCheck,
  Sun,
  Target,
  Trash2,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useIsClient } from "@/lib/use-is-client";
import { useI18n } from "@/lib/i18n";
import { useStudent } from "@/components/providers/student-provider";
import { Alert } from "@/components/ui/alert";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { Field, Input, Select } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { CURRICULA, EDUCATION_LEVELS, GRADES_BY_LEVEL, LANGUAGES } from "@/lib/constants";
import { curriculumDescription, curriculumLabel, gradeLabel, languageLabel, levelDescription, levelLabel } from "@/lib/labels";
import { cn, minutesLabel } from "@/lib/utils";
import type { AppLanguage, Curriculum, EducationLevel } from "@/types";

type Errors = Partial<
  Record<"firstName" | "lastName" | "dailyGoalMinutes" | "weeklyGoalMinutes", string>
>;

export function SettingsForm() {
  const { hydrated } = useStudent();
  return <SettingsFields key={hydrated ? "ready" : "initial"} />;
}

function SettingsFields() {
  const { student, updateStudent, resetStudent, cloudSync } = useStudent();
  const { theme, setTheme } = useTheme();
  const isClient = useIsClient();
  const { t, lang, setLang } = useI18n();

  const sections = [
    { id: "profile", label: t("Profile", "Προφίλ"), icon: CircleUserRound },
    { id: "education", label: t("Education", "Εκπαίδευση"), icon: GraduationCap },
    { id: "goals", label: t("Goals", "Στόχοι"), icon: Target },
    { id: "notifications", label: t("Notifications", "Ειδοποιήσεις"), icon: BellRing },
    { id: "appearance", label: t("Appearance", "Εμφάνιση"), icon: Sun },
    { id: "privacy", label: t("Data & privacy", "Δεδομένα & απόρρητο"), icon: ShieldCheck },
  ];

  const [firstName, setFirstName] = useState(student.firstName);
  const [lastName, setLastName] = useState(student.lastName);
  const [level, setLevel] = useState<EducationLevel>(student.level);
  const [grade, setGrade] = useState(student.grade);
  const [curriculum, setCurriculum] = useState<Curriculum>(student.curriculum);
  const [language, setLanguage] = useState<AppLanguage>(student.language);
  const [daily, setDaily] = useState(String(student.dailyGoalMinutes));
  const [weekly, setWeekly] = useState(String(student.weeklyGoalMinutes));
  const [notifyHomework, setNotifyHomework] = useState(student.notifyHomework);
  const [notifyExams, setNotifyExams] = useState(student.notifyExams);
  const [notifyWeeklyReport, setNotifyWeeklyReport] = useState(student.notifyWeeklyReport);

  const [errors, setErrors] = useState<Errors>({});
  const [saved, setSaved] = useState<"local" | "cloud" | null>(null);
  const [saveError, setSaveError] = useState("");
  const [saving, setSaving] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);

  useEffect(() => {
    if (!saved) return;
    const timer = setTimeout(() => setSaved(null), 3000);
    return () => clearTimeout(timer);
  }, [saved]);

  function changeLevel(next: EducationLevel) {
    setLevel(next);
    const options = GRADES_BY_LEVEL[next];
    if (!options.includes(grade)) setGrade(options[0]);
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaveError("");
    const nextErrors: Errors = {};
    if (!firstName.trim()) nextErrors.firstName = t("First name is required.", "Το όνομα είναι υποχρεωτικό.");
    if (!lastName.trim()) nextErrors.lastName = t("Last name is required.", "Το επώνυμο είναι υποχρεωτικό.");

    const dailyValue = Number(daily);
    if (!Number.isFinite(dailyValue) || dailyValue < 10 || dailyValue > 480) {
      nextErrors.dailyGoalMinutes = t(
        "Daily goal must be between 10 and 480 minutes.",
        "Ο ημερήσιος στόχος πρέπει να είναι μεταξύ 10 και 480 λεπτών.",
      );
    }
    const weeklyValue = Number(weekly);
    if (!Number.isFinite(weeklyValue) || weeklyValue < 60 || weeklyValue > 2400) {
      nextErrors.weeklyGoalMinutes = t(
        "Weekly goal must be between 60 and 2,400 minutes.",
        "Ο εβδομαδιαίος στόχος πρέπει να είναι μεταξύ 60 και 2.400 λεπτών.",
      );
    } else if (Number.isFinite(dailyValue) && weeklyValue < dailyValue) {
      nextErrors.weeklyGoalMinutes = t(
        "Weekly goal should be at least your daily goal.",
        "Ο εβδομαδιαίος στόχος πρέπει να είναι τουλάχιστον όσο ο ημερήσιος.",
      );
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSaving(true);
    const result = await updateStudent({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      level,
      grade,
      curriculum,
      language,
      dailyGoalMinutes: dailyValue,
      weeklyGoalMinutes: weeklyValue,
      notifyHomework,
      notifyExams,
      notifyWeeklyReport,
    });
    setSaving(false);

    if (language !== lang) setLang(language);

    if (result.error) {
      setSaveError(result.error);
      setSaved(null);
      return;
    }

    setSaved(result.savedToCloud ? "cloud" : "local");
  }

  function resetEverything() {
    resetStudent();
    try {
      window.localStorage.removeItem("studyai.homework-demo");
      window.localStorage.removeItem("studyai.planner-demo");
    } catch {
      // Ignore storage errors.
    }
    setResetOpen(false);
    window.location.reload();
  }

  return (
    <form onSubmit={save} noValidate className="grid items-start gap-5 xl:grid-cols-[220px_minmax(0,1fr)]">
      <nav aria-label={t("Settings sections", "Ενότητες ρυθμίσεων")} className="hidden xl:block xl:sticky xl:top-[88px]">
        <div className="rounded-2xl border border-border bg-card p-2 shadow-soft">
          <ul className="space-y-0.5">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[12px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <section.icon className="size-3.5" aria-hidden="true" />
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className={cloudSync ? "mt-3 rounded-2xl border border-success/20 bg-success-soft p-3" : "mt-3 rounded-2xl border border-warning/20 bg-warning-soft p-3"}>
          <p className={cloudSync ? "text-[10px] font-semibold uppercase tracking-[0.1em] text-success" : "text-[10px] font-semibold uppercase tracking-[0.1em] text-warning"}>
            {cloudSync ? t("Cloud sync", "Συγχρονισμός cloud") : t("Demo mode", "Λειτουργία demo")}
          </p>
          <p className={cloudSync ? "mt-1 text-[10.5px] leading-relaxed text-success/90" : "mt-1 text-[10.5px] leading-relaxed text-warning/90"}>
            {cloudSync
              ? t("Your settings are saved to your Supabase account.", "Οι ρυθμίσεις σου αποθηκεύονται στον λογαριασμό σου στο Supabase.")
              : t(
                  "Settings save to this browser only. No real authentication or cloud sync is active in Phase 1.",
                  "Οι ρυθμίσεις αποθηκεύονται μόνο σε αυτό το πρόγραμμα περιήγησης. Δεν υπάρχει πραγματική ταυτοποίηση ή συγχρονισμός cloud στη Φάση 1.",
                )}
          </p>
        </div>
      </nav>

      <div className="min-w-0 space-y-5">
        <Card className="overflow-hidden">
          <div className="h-20 bg-gradient-to-r from-primary-soft via-primary/10 to-transparent" />
          <CardContent className="-mt-8 flex flex-col gap-3 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6">
            <div className="flex items-end gap-3">
              <span className="rounded-full ring-4 ring-card">
                <Avatar
                  firstName={firstName || student.firstName}
                  lastName={lastName || student.lastName}
                  size="lg"
                />
              </span>
              <div className="pb-1">
                <p className="font-display text-[17px] font-bold tracking-[-0.02em]">
                  {firstName} {lastName}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {gradeLabel(grade, lang)} · {student.school}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="warning">{t("Demo student", "Μαθητής demo")}</Badge>
              <Badge variant="outline">{curriculumLabel(student.curriculum, lang)}</Badge>
            </div>
          </CardContent>
        </Card>

        <Card id="profile" className="scroll-mt-24">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <CircleUserRound className="size-4 text-primary" aria-hidden="true" />
              {t("Profile", "Προφίλ")}
            </CardTitle>
            <CardDescription>{t("How your name appears across StudyAI.", "Πώς εμφανίζεται το όνομά σου στο StudyAI.")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label={t("First name", "Όνομα")} htmlFor="settings-first" error={errors.firstName}>
                <Input
                  id="settings-first"
                  autoComplete="given-name"
                  value={firstName}
                  onChange={(event) => {
                    setFirstName(event.target.value);
                    setErrors((current) => ({ ...current, firstName: undefined }));
                  }}
                  aria-invalid={Boolean(errors.firstName)}
                  maxLength={40}
                />
              </Field>
              <Field label={t("Last name", "Επώνυμο")} htmlFor="settings-last" error={errors.lastName}>
                <Input
                  id="settings-last"
                  autoComplete="family-name"
                  value={lastName}
                  onChange={(event) => {
                    setLastName(event.target.value);
                    setErrors((current) => ({ ...current, lastName: undefined }));
                  }}
                  aria-invalid={Boolean(errors.lastName)}
                  maxLength={40}
                />
              </Field>
            </div>
            <Field label={t("Email address", "Διεύθυνση email")} htmlFor="settings-email" hint={t("Managed by your school in Phase 2.", "Διαχειρίζεται από το σχολείο σου στη Φάση 2.")}>
              <Input id="settings-email" value={student.email} readOnly disabled />
            </Field>
            <Field label={t("School", "Σχολείο")} htmlFor="settings-school" hint={t("Contact your school administrator to change this.", "Επικοινώνησε με τον διαχειριστή του σχολείου σου για να το αλλάξεις.")}>
              <Input id="settings-school" value={student.school} readOnly disabled />
            </Field>
          </CardContent>
        </Card>

        <Card id="education" className="scroll-mt-24">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="size-4 text-primary" aria-hidden="true" />
              {t("Education", "Εκπαίδευση")}
            </CardTitle>
            <CardDescription>
                {t("StudyAI tailors every explanation, quiz and summary to this profile.", "Το StudyAI προσαρμόζει κάθε εξήγηση, κουίζ και σύνοψη σε αυτό το προφίλ.")}
              </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <fieldset>
              <legend className="mb-2 text-[13px] font-medium text-foreground/90">
                {t("School level", "Επίπεδο εκπαίδευσης")}
              </legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {EDUCATION_LEVELS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => changeLevel(option.value)}
                    aria-pressed={level === option.value}
                    className={cn(
                      "rounded-xl border p-3 text-left transition-colors",
                      level === option.value
                        ? "border-primary bg-primary-soft"
                        : "border-border bg-background hover:border-foreground/20",
                    )}
                  >
                    <span className="block text-[12px] font-semibold">{levelLabel(option.value, lang)}</span>
                      <span className="mt-0.5 block text-[10px] text-muted-foreground">
                        {levelDescription(option.value, lang)}
                      </span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Grade" htmlFor="settings-grade">
                <Select
                  id="settings-grade"
                  value={grade}
                  onChange={(event) => setGrade(event.target.value)}
                >
                  {GRADES_BY_LEVEL[level].map((option) => (
                    <option key={option} value={option}>
                      {gradeLabel(option, lang)}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label={t("App language", "Γλώσσα εφαρμογής")} htmlFor="settings-language">
                <Select
                  id="settings-language"
                  value={language}
                  onChange={(event) => setLanguage(event.target.value as AppLanguage)}
                >
                  {LANGUAGES.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.native} ({languageLabel(option.value, lang)})
                    </option>
                  ))}
                </Select>
              </Field>
            </div>

            <fieldset>
              <legend className="mb-2 flex items-center gap-1.5 text-[13px] font-medium text-foreground/90">
                <Languages className="size-3.5 text-muted-foreground" aria-hidden="true" />
                {t("Curriculum", "Αναλυτικό πρόγραμμα")}
              </legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {CURRICULA.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setCurriculum(option.value)}
                    aria-pressed={curriculum === option.value}
                    className={cn(
                      "flex items-start gap-2.5 rounded-xl border p-3 text-left transition-colors",
                      curriculum === option.value
                        ? "border-primary bg-primary-soft"
                        : "border-border bg-background hover:border-foreground/20",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border",
                        curriculum === option.value
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border",
                      )}
                    >
                      {curriculum === option.value ? (
                        <Check className="size-2.5" aria-hidden="true" />
                      ) : null}
                    </span>
                    <span>
                      <span className="block text-[12px] font-semibold">{curriculumLabel(option.value, lang)}</span>
                      <span className="mt-0.5 block text-[10px] leading-relaxed text-muted-foreground">
                        {curriculumDescription(option.value, lang)}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>
          </CardContent>
        </Card>

        <Card id="goals" className="scroll-mt-24">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <Target className="size-4 text-primary" aria-hidden="true" />
              {t("Study goals", "Στόχοι μελέτης")}
            </CardTitle>
            <CardDescription>
                {t("Small, consistent sessions beat long cramming. Set something realistic.", "Μικρές, σταθερές συνεδρίες νικούν το διάβασμα της τελευταίας στιγμής. Βάλε έναν ρεαλιστικό στόχο.")}
              </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <Field
                label={t("Daily goal (minutes)", "Ημερήσιος στόχος (λεπτά)")}
                htmlFor="settings-daily"
                error={errors.dailyGoalMinutes}
              >
                <Input
                  id="settings-daily"
                  type="number"
                  min={10}
                  max={480}
                  step={5}
                  value={daily}
                  onChange={(event) => {
                    setDaily(event.target.value);
                    setErrors((current) => ({ ...current, dailyGoalMinutes: undefined }));
                  }}
                  aria-invalid={Boolean(errors.dailyGoalMinutes)}
                />
              </Field>
              <Field
                label={t("Weekly goal (minutes)", "Εβδομαδιαίος στόχος (λεπτά)")}
                htmlFor="settings-weekly"
                error={errors.weeklyGoalMinutes}
              >
                <Input
                  id="settings-weekly"
                  type="number"
                  min={60}
                  max={2400}
                  step={15}
                  value={weekly}
                  onChange={(event) => {
                    setWeekly(event.target.value);
                    setErrors((current) => ({ ...current, weeklyGoalMinutes: undefined }));
                  }}
                  aria-invalid={Boolean(errors.weeklyGoalMinutes)}
                />
              </Field>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { label: "Light · 15 min/day", value: 15 },
                { label: "Balanced · 30 min/day", value: 30 },
                { label: "Focused · 45 min/day", value: 45 },
                { label: "Intense · 60 min/day", value: 60 },
              ].map((preset) => (
                <button
                  key={preset.value}
                  type="button"
                  onClick={() => {
                    setDaily(String(preset.value));
                    setWeekly(String(preset.value * 5));
                    setErrors((current) => ({
                      ...current,
                      dailyGoalMinutes: undefined,
                      weeklyGoalMinutes: undefined,
                    }));
                  }}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-[10.5px] font-medium transition-colors",
                    Number(daily) === preset.value
                      ? "border-primary bg-primary-soft text-primary"
                      : "border-border bg-background text-muted-foreground hover:text-foreground",
                  )}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="rounded-xl bg-muted/60 p-3">
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                {t("Today you've studied", "Σήμερα μελέτησες")}{" "}
                <span className="font-semibold text-foreground">
                  {minutesLabel(student.minutesStudiedToday, lang)}
                </span>{" "}
                {t("towards a", "από στόχο")}{" "}
                <span className="font-semibold text-foreground">
                  {minutesLabel(Number(daily) || student.dailyGoalMinutes, lang)}
                </span>
                {t(`. Current streak: ${student.studyStreak} days.`, `. ?????? ????: ${student.studyStreak} ??????.`)}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card id="notifications" className="scroll-mt-24">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <BellRing className="size-4 text-primary" aria-hidden="true" />
              {t("Notifications", "Ειδοποιήσεις")}
            </CardTitle>
            <CardDescription>
                {t("Choose what StudyAI should nudge you about. Delivery is not active in this demo.", "Επίλεξε για τι θέλεις να σε υπενθυμίζει το StudyAI. Η αποστολή δεν είναι ενεργή σε αυτό το demo.")}
              </CardDescription>
          </CardHeader>
          <CardContent className="divide-y divide-border">
            {[
              {
                id: "notify-homework",
                title: t("Homework reminders", "Υπενθυμίσεις εργασιών"),
                description: t("A gentle reminder the day before something is due.", "Μια ήπια υπενθύμιση την προηγούμενη μέρα από την προθεσμία."),
                checked: notifyHomework,
                onChange: setNotifyHomework,
              },
              {
                id: "notify-exams",
                title: t("Exam countdowns", "Αντίστροφη μέτρηση εξετάσεων"),
                description: t("Study suggestions as an exam gets closer.", "Προτάσεις μελέτης καθώς πλησιάζει μια εξέταση."),
                checked: notifyExams,
                onChange: setNotifyExams,
              },
              {
                id: "notify-weekly",
                title: t("Weekly progress report", "Εβδομαδιαία αναφορά προόδου"),
                description: t("A short Sunday summary of your study patterns.", "Μια σύντομη κυριακάτικη σύνοψη της μελέτης σου."),
                checked: notifyWeeklyReport,
                onChange: setNotifyWeeklyReport,
              },
            ].map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
              >
                <div className="min-w-0">
                  <p className="text-[12.5px] font-medium">{item.title}</p>
                  <p className="mt-0.5 text-[10.5px] leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
                <Switch
                  id={item.id}
                  checked={item.checked}
                  onCheckedChange={item.onChange}
                  label={item.title}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card id="appearance" className="scroll-mt-24">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <Sun className="size-4 text-primary" aria-hidden="true" />
              {t("Appearance", "Εμφάνιση")}
            </CardTitle>
            <CardDescription>{t("StudyAI follows your system by default.", "Το StudyAI ακολουθεί το σύστημα σου από προεπιλογή.")}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 sm:grid-cols-3">
              {[
                { value: "light", label: t("Light", "Φωτεινό"), icon: Sun },
                { value: "dark", label: t("Dark", "Σκοτεινό"), icon: Moon },
                { value: "system", label: t("System", "Σύστημα"), icon: Laptop },
              ].map((option) => {
                const active = isClient && theme === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setTheme(option.value)}
                    aria-pressed={active}
                    className={cn(
                      "flex items-center gap-2.5 rounded-xl border p-3 transition-colors",
                      active
                        ? "border-primary bg-primary-soft text-primary"
                        : "border-border bg-background text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <option.icon className="size-4" aria-hidden="true" />
                    <span className="text-[12px] font-semibold">{option.label}</span>
                    {active ? <Check className="ml-auto size-3.5" aria-hidden="true" /> : null}
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card id="privacy" className="scroll-mt-24">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
              {t("Data & privacy", "Δεδομένα & απόρρητο")}
            </CardTitle>
            <CardDescription>
                {t("Everything in Phase 1 stays in your browser. Nothing is uploaded.", "Όλα στη Φάση 1 μένουν στον browser σου. Τίποτα δεν ανεβαίνει.")}
              </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Alert variant="info" title={t("Demo data only", "Μόνο δεδομένα demo")}>
                {t("Your profile, planner and homework progress are stored in this browser's local storage. Clearing site data resets everything.", "Το προφίλ, το πρόγραμμα και η πρόοδος εργασιών σου αποθηκεύονται στο local storage αυτού του browser. Η εκκαθάριση δεδομένων τα επαναφέρει όλα.")}
              </Alert>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button
                type="button"
                variant="outline"
                onClick={() => setResetOpen(true)}
                className="text-danger hover:bg-danger-soft sm:w-auto"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
                {t("Reset demo data", "Επαναφορά δεδομένων demo")}
              </Button>
              <Button type="button" variant="ghost" disabled className="sm:w-auto">
                <Trash2 className="size-4" aria-hidden="true" />
                {t("Delete account (Phase 2)", "Διαγραφή λογαριασμού (Φάση 2)")}
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="sticky bottom-[76px] z-20 lg:bottom-4">
          <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card/95 p-3 shadow-lift backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              {saveError ? (
                <p role="status" className="text-[12px] font-semibold text-danger">
                  {t("Could not save to cloud: ", "Δεν αποθηκεύτηκε στο cloud: ")}{saveError}
                </p>
              ) : saved ? (
                <p role="status" className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-success">
                  <Check className="size-3.5" aria-hidden="true" />
                  {saved === "cloud"
                    ? t("Saved to your account", "Αποθηκεύτηκε στον λογαριασμό σου")
                    : t("Preferences saved to this browser", "Οι προτιμήσεις αποθηκεύτηκαν σε αυτόν τον browser")}
                </p>
              ) : (
                <p className="text-[11.5px] leading-relaxed text-muted-foreground">
                  {t("Changes apply to your dashboard immediately after saving.", "Οι αλλαγές εφαρμόζονται στον πίνακα ελέγχου αμέσως μετά την αποθήκευση.")}
                </p>
              )}
            </div>
            <Button type="submit" className="shrink-0" loading={saving}>
              <Save className="size-4" aria-hidden="true" />
              {saving ? t("Saving...", "Αποθήκευση...") : t("Save changes", "Αποθήκευση αλλαγών")}
            </Button>
          </div>
        </div>
      </div>

      <Dialog
        open={resetOpen}
        onOpenChange={setResetOpen}
        title={t("Reset all demo data?", "Επαναφορά όλων των δεδομένων demo;")}
        description={t("This clears your profile preferences, planner tasks and homework ticks, then reloads the workspace.", "Αυτό καθαρίζει τις προτιμήσεις προφίλ, τις εργασίες προγράμματος και την πρόοδο εργασιών, και μετά φορτώνει ξανά τον χώρο εργασίας.")}
        footer={
          <>
            <Button variant="ghost" onClick={() => setResetOpen(false)}>
              {t("Cancel", "Ακύρωση")}
            </Button>
            <Button variant="danger" onClick={resetEverything}>
              <RotateCcw className="size-4" aria-hidden="true" />
              {t("Reset everything", "Επαναφορά όλων")}
            </Button>
          </>
        }
      >
        <p className="text-[12px] leading-relaxed text-muted-foreground">
          {t("This is the quickest way to see StudyAI's default sample student again. It does not affect any real account because none exists in this demo.", "Αυτός είναι ο πιο γρήγορος τρόπος να δεις ξανά τον προεπιλεγμένο μαθητή demo του StudyAI. Δεν επηρεάζει κανέναν πραγματικό λογαριασμό γιατί δεν υπάρχει σε αυτό το demo.")}
        </p>
      </Dialog>
    </form>
  );
}
