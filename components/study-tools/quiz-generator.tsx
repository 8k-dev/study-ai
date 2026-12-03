"use client";

import { useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronRight,
  ListChecks,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";
import { useStudent } from "@/components/providers/student-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, Input, Select } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { ToolDemoNotice } from "@/components/study-tools/tool-demo-notice";
import { DIFFICULTIES, GRADES_BY_LEVEL, QUIZ_LENGTHS, SUBJECTS, type Difficulty } from "@/lib/constants";
import { getQuizBank } from "@/lib/demo-data";
import { useI18n } from "@/lib/i18n";
import { difficultyLabel, gradeLabel, subjectLabel } from "@/lib/labels";
import { cn } from "@/lib/utils";
import type { QuizQuestion } from "@/types";

interface QuizMeta {
  subject: string;
  grade: string;
  difficulty: Difficulty;
  requested: number;
  topic: string;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

export function QuizGenerator() {
  const { student } = useStudent();
  const { t, lang } = useI18n();
  const grades = GRADES_BY_LEVEL[student.level];

  const [subject, setSubject] = useState("Biology");
  const [grade, setGrade] = useState(student.grade);
  const [difficulty, setDifficulty] = useState<Difficulty>("Medium");
  const [count, setCount] = useState(5);
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [quiz, setQuiz] = useState<QuizQuestion[] | null>(null);
  const [meta, setMeta] = useState<QuizMeta | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);

  const bank = useMemo(() => getQuizBank(subject, lang), [subject, lang]);
  const lengthOptions = QUIZ_LENGTHS.filter((length) => length <= bank.length);

  function changeSubject(next: string) {
    setSubject(next);
    const available = getQuizBank(next, lang).length;
    if (count > available) setCount(Math.min(...QUIZ_LENGTHS.filter((length) => length <= available)));
  }

  async function generate() {
    setError("");
    setLoading(true);
    setSubmitted(false);
    setAnswers({});
    try {
      const res = await fetch("/api/ai/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, grade, difficulty, count, lang, topic: topic.trim() }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !Array.isArray(json.questions) || json.questions.length === 0) {
        throw new Error(json.error || "AI error");
      }
      const selected: QuizQuestion[] = json.questions.slice(0, count).map((q: any, i: number) => ({
        id: q.id || `aiq-${Date.now()}-${i}`,
        prompt: String(q.prompt || ""),
        options: Array.isArray(q.options) ? q.options.slice(0, 4).map(String) : [],
        correctIndex: Number.isInteger(q.correctIndex) ? q.correctIndex : 0,
        explanation: String(q.explanation || ""),
      })).filter((q: QuizQuestion) => q.prompt && q.options.length === 4);
      if (selected.length === 0) throw new Error("No valid questions");
      setQuiz(selected);
      setMeta({ subject, grade, difficulty, requested: count, topic: topic.trim() });
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 800));
      const selected = shuffle(bank).slice(0, count);
      setQuiz(selected);
      setMeta({ subject, grade, difficulty, requested: count, topic: topic.trim() });
    } finally {
      setLoading(false);
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  }

  function submit() {
    if (!quiz) return;
    const unanswered = quiz.filter((question) => answers[question.id] === undefined).length;
    if (unanswered > 0) {
      setError(
        t(
          `Answer all questions first — ${unanswered} still unanswered.`,
          `Απάντησε πρώτα σε όλες τις ερωτήσεις — έμειναν ${unanswered} αναπάντητες.`,
        ),
      );
      return;
    }
    setError("");
    setSubmitted(true);
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  }

  function retry() {
    setAnswers({});
    setSubmitted(false);
    setError("");
  }

  function reset() {
    setQuiz(null);
    setMeta(null);
    setAnswers({});
    setSubmitted(false);
    setError("");
  }

  const answeredCount = quiz
    ? quiz.filter((question) => answers[question.id] !== undefined).length
    : 0;
  const score = quiz
    ? quiz.filter((question) => answers[question.id] === question.correctIndex).length
    : 0;
  const percentage = quiz ? Math.round((score / quiz.length) * 100) : 0;

  return (
    <div className="grid items-start gap-5 xl:grid-cols-[340px_minmax(0,1fr)]">
      <Card className="xl:sticky xl:top-[88px]">
        <CardHeader className="pb-4">
          <CardTitle>{t("Build your quiz", "Φτιάξε το κουίζ σου")}</CardTitle>
          <CardDescription>
            {t(
              "Choose a subject and difficulty. Everything is tailored to your grade.",
              "Διάλεξε μάθημα και δυσκολία. Όλα προσαρμόζονται στην τάξη σου.",
            )}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Field label={t("Subject", "Μάθημα")} htmlFor="quiz-subject">
            <Select
              id="quiz-subject"
              value={subject}
              onChange={(event) => changeSubject(event.target.value)}
            >
              {SUBJECTS.map((item) => (
                <option key={item} value={item}>
                  {subjectLabel(item, lang)}
                </option>
              ))}
            </Select>
          </Field>

          <Field label={t("Grade", "Τάξη")} htmlFor="quiz-grade">
            <Select
              id="quiz-grade"
              value={grade}
              onChange={(event) => setGrade(event.target.value)}
            >
              {grades.map((item) => (
                <option key={item} value={item}>
                  {gradeLabel(item, lang)}
                </option>
              ))}
            </Select>
          </Field>

          <fieldset>
            <legend className="mb-1.5 text-[13px] font-medium text-foreground/90">
              {t("Difficulty", "Δυσκολία")}
            </legend>
            <div className="grid grid-cols-2 gap-1.5">
              {DIFFICULTIES.map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setDifficulty(level)}
                  aria-pressed={difficulty === level}
                  className={cn(
                    "rounded-xl border px-3 py-2 text-[11.5px] font-medium transition-colors",
                    difficulty === level
                      ? "border-primary bg-primary-soft text-primary"
                      : "border-border bg-background text-muted-foreground hover:border-foreground/20 hover:text-foreground",
                  )}
                >
                  {difficultyLabel(level, lang)}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-1.5 text-[13px] font-medium text-foreground/90">
              {t("Number of questions", "Αριθμός ερωτήσεων")}
            </legend>
            <div className="grid grid-cols-2 gap-1.5">
              {lengthOptions.map((length) => (
                <button
                  key={length}
                  type="button"
                  onClick={() => setCount(length)}
                  aria-pressed={count === length}
                  className={cn(
                    "rounded-xl border py-2 text-[11.5px] font-medium transition-colors",
                    count === length
                      ? "border-primary bg-primary-soft text-primary"
                      : "border-border bg-background text-muted-foreground hover:border-foreground/20 hover:text-foreground",
                  )}
                >
                  {t(`${length} questions`, `${length} ερωτήσεις`)}
                </button>
              ))}
            </div>
            <p className="mt-1.5 text-[10px] text-muted-foreground">
              {t(
                `Demo bank: ${bank.length} sample questions available for ${subjectLabel(subject, lang)}.`,
                `Δοκιμαστική τράπεζα: ${bank.length} δείγματα ερωτήσεων για ${subjectLabel(subject, lang)}.`,
              )}
            </p>
          </fieldset>

          <Field
            label={t("Focus topic", "Θέμα εστίασης")}
            htmlFor="quiz-topic"
            optional
            hint={t("e.g. cell structures, algebra", "π.χ. κυτταρικές δομές, άλγεβρα")}
          >
            <Input
              id="quiz-topic"
              value={topic}
              maxLength={80}
              onChange={(event) => setTopic(event.target.value)}
              placeholder={t("Any particular topic?", "Κάποιο συγκεκριμένο θέμα;")}
            />
          </Field>

          {error ? (
            <p role="alert" className="text-[11px] font-medium text-danger">
              {error}
            </p>
          ) : null}

          <Button onClick={generate} loading={loading} size="lg" className="w-full">
            {loading ? (
              t("Preparing questions…", "Ετοιμάζω τις ερωτήσεις…")
            ) : (
              <>
                <Sparkles className="size-4" aria-hidden="true" />
                {t("Generate quiz", "Δημιούργησε κουίζ")}
              </>
            )}
          </Button>

          <ToolDemoNotice>
            {t(
              "Questions come from a small pre-written demo bank. A real adaptive quiz engine arrives in a later phase.",
              "Οι ερωτήσεις προέρχονται από μια μικρή, προσχεδιασμένη δοκιμαστική τράπεζα. Μια πραγματική προσαρμοστική μηχανή κουίζ έρχεται σε επόμενη φάση.",
            )}
          </ToolDemoNotice>
        </CardContent>
      </Card>

      <div ref={resultRef} className="scroll-mt-24">
        {loading ? (
          <Card>
            <CardContent className="flex min-h-[420px] flex-col items-center justify-center p-8 text-center">
              <span className="relative grid size-16 place-items-center rounded-2xl bg-primary-soft text-primary">
                <Sparkles className="size-7 animate-pulse" aria-hidden="true" />
              </span>
              <p className="mt-5 text-[14px] font-semibold">
                {t("Building your practice set…", "Φτιάχνω το σετ εξάσκησής σου…")}
              </p>
              <p className="mt-1 max-w-xs text-[11.5px] leading-relaxed text-muted-foreground">
                {t(
                  `Selecting questions for ${subjectLabel(subject, lang)}, ${gradeLabel(grade, lang)}, ${difficultyLabel(difficulty, lang).toLowerCase()} difficulty.`,
                  `Επιλέγω ερωτήσεις για ${subjectLabel(subject, lang)}, ${gradeLabel(grade, lang)}, δυσκολία ${difficultyLabel(difficulty, lang).toLowerCase()}.`,
                )}
              </p>
              <div className="mt-6 w-full max-w-xs space-y-2">
                <Progress value={65} label={t("Preparing quiz", "Προετοιμασία κουίζ")} />
                <p className="text-[10px] text-muted-foreground">
                  {t("Demo generation · about a second", "Δοκιμαστική δημιουργία · περίπου ένα δευτερόλεπτο")}
                </p>
              </div>
            </CardContent>
          </Card>
        ) : quiz && meta ? (
          <div className="space-y-4">
            <Card>
              <CardContent className="p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                      <ListChecks className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[14px] font-semibold">
                        {subjectLabel(meta.subject, lang)} · {t("Practice", "Εξάσκηση")} ·{" "}
                        {difficultyLabel(meta.difficulty, lang)}
                      </p>
                      <p className="mt-0.5 text-[10.5px] text-muted-foreground">
                        {gradeLabel(meta.grade, lang)}
                        {meta.topic ? ` · ${t("Focus", "Εστίαση")}: ${meta.topic}` : ""} ·{" "}
                        {t(`${quiz.length} questions`, `${quiz.length} ερωτήσεις`)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="warning">{t("Demo quiz", "Δοκιμαστικό κουίζ")}</Badge>
                    <Button variant="ghost" size="sm" onClick={reset}>
                      <RefreshCw className="size-3.5" aria-hidden="true" />
                      {t("New", "Νέο")}
                    </Button>
                  </div>
                </div>

                {submitted ? (
                  <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-primary/15 bg-primary-soft p-4 sm:flex-row sm:items-center">
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-card text-primary shadow-soft">
                      <Trophy className="size-5" aria-hidden="true" />
                    </span>
                    <div className="flex-1">
                      <p className="text-[13px] font-semibold">
                        {percentage >= 80
                          ? t("Excellent work — you've got this.", "Εξαιρετικά — τα κατάφερες!")
                          : percentage >= 50
                            ? t(
                                "Good effort — review the missed questions.",
                                "Καλή προσπάθεια — δες ξανά τις ερωτήσεις που έχασες.",
                              )
                            : t(
                                "Keep going — review the explanations below.",
                                "Συνέχισε — δες τις εξηγήσεις παρακάτω.",
                              )}
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">
                        {t(
                          `You scored ${score} out of ${quiz.length} (${percentage}%).`,
                          `Σκόραρες ${score} από ${quiz.length} (${percentage}%).`,
                        )}
                      </p>
                      <Progress
                        value={percentage}
                        className="mt-2 h-1.5"
                        label={t("Quiz score", "Βαθμολογία κουίζ")}
                      />
                    </div>
                    <Button variant="outline" size="sm" onClick={retry}>
                      <RotateCcw className="size-3.5" aria-hidden="true" />
                      {t("Try again", "Δοκίμασε ξανά")}
                    </Button>
                  </div>
                ) : (
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-[10.5px] text-muted-foreground">
                      <span>
                        {t(
                          `${answeredCount} of ${quiz.length} answered`,
                          `Απαντήθηκαν ${answeredCount} από ${quiz.length}`,
                        )}
                      </span>
                      <span>
                        {t(
                          `${Math.round((answeredCount / quiz.length) * 100)}% complete`,
                          `${Math.round((answeredCount / quiz.length) * 100)}% συμπληρωμένο`,
                        )}
                      </span>
                    </div>
                    <Progress
                      value={(answeredCount / quiz.length) * 100}
                      className="mt-1.5 h-1.5"
                      label={t("Quiz completion", "Ολοκλήρωση κουίζ")}
                    />
                  </div>
                )}
              </CardContent>
            </Card>

            {quiz.map((question, questionIndex) => {
              const selected = answers[question.id];
              const isCorrect = selected === question.correctIndex;
              return (
                <Card key={question.id} className="overflow-hidden">
                  <CardContent className="p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-[13px] font-semibold leading-relaxed">
                        <span className="mr-1.5 text-muted-foreground">{questionIndex + 1}.</span>
                        {question.prompt}
                      </p>
                      {submitted ? (
                        isCorrect ? (
                          <Badge variant="success" className="shrink-0">
                            {t("Correct", "Σωστό")}
                          </Badge>
                        ) : (
                          <Badge variant="danger" className="shrink-0">
                            {t("Review", "Ξαναδές")}
                          </Badge>
                        )
                      ) : null}
                    </div>

                    <fieldset className="mt-3.5 grid gap-2" disabled={submitted}>
                      <legend className="sr-only">{question.prompt}</legend>
                      {question.options.map((option, optionIndex) => {
                        const chosen = selected === optionIndex;
                        const showCorrect = submitted && optionIndex === question.correctIndex;
                        const showWrong = submitted && chosen && !isCorrect;

                        return (
                          <label
                            key={option}
                            className={cn(
                              "flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-2.5 text-[12px] transition-colors",
                              showCorrect
                                ? "border-success/40 bg-success-soft"
                                : showWrong
                                  ? "border-danger/40 bg-danger-soft"
                                  : chosen
                                    ? "border-primary/40 bg-primary-soft"
                                    : "border-border bg-background hover:border-foreground/20",
                              submitted && "cursor-default",
                            )}
                          >
                            <input
                              type="radio"
                              name={`question-${question.id}`}
                              value={optionIndex}
                              checked={chosen}
                              onChange={() =>
                                setAnswers((current) => ({
                                  ...current,
                                  [question.id]: optionIndex,
                                }))
                              }
                              className="sr-only"
                            />
                            <span
                              className={cn(
                                "grid size-6 shrink-0 place-items-center rounded-full border text-[10px] font-bold",
                                showCorrect
                                  ? "border-success bg-success text-white"
                                  : showWrong
                                    ? "border-danger bg-danger text-white"
                                    : chosen
                                      ? "border-primary bg-primary text-white"
                                      : "border-border bg-card text-muted-foreground",
                              )}
                            >
                              {String.fromCharCode(65 + optionIndex)}
                            </span>
                            <span className="flex-1">{option}</span>
                            {showCorrect ? (
                              <CheckCircle2 className="size-4 text-success" aria-hidden="true" />
                            ) : showWrong ? (
                              <XCircle className="size-4 text-danger" aria-hidden="true" />
                            ) : null}
                          </label>
                        );
                      })}
                    </fieldset>

                    {submitted ? (
                      <div className="mt-3 rounded-xl bg-muted/60 px-3.5 py-2.5">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                          {t("Why", "Γιατί")}
                        </p>
                        <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
                          {question.explanation}
                        </p>
                      </div>
                    ) : null}
                  </CardContent>
                </Card>
              );
            })}

            {submitted ? (
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button variant="outline" onClick={retry} className="flex-1">
                  <RotateCcw className="size-4" aria-hidden="true" />
                  {t("Retake this quiz", "Ξανά αυτό το κουίζ")}
                </Button>
                <Button onClick={reset} className="flex-1">
                  <RefreshCw className="size-4" aria-hidden="true" />
                  {t("Generate another", "Δημιούργησε άλλο")}
                </Button>
              </div>
            ) : (
              <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[12px] font-semibold">
                    {answeredCount === quiz.length
                      ? t("All questions answered", "Απάντησες σε όλες τις ερωτήσεις")
                      : t(
                          "Answer every question to see your score",
                          "Απάντησε σε όλες τις ερωτήσεις για να δεις το σκορ σου",
                        )}
                  </p>
                  <p className="mt-0.5 text-[10.5px] text-muted-foreground">
                    {t(
                      "Explanations appear after you submit.",
                      "Οι εξηγήσεις εμφανίζονται μετά την υποβολή.",
                    )}
                  </p>
                </div>
                <Button onClick={submit} disabled={answeredCount !== quiz.length}>
                  {t("Check my answers", "Έλεγξε τις απαντήσεις μου")}
                  <ChevronRight className="size-4" aria-hidden="true" />
                </Button>
              </div>
            )}

            {error ? (
              <p role="alert" className="text-[11px] font-medium text-danger">
                {error}
              </p>
            ) : null}
          </div>
        ) : (
          <Card className="overflow-hidden">
            <CardContent className="flex min-h-[460px] flex-col items-center justify-center p-8 text-center">
              <span className="grid size-16 place-items-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <ListChecks className="size-7" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-[17px] font-semibold">
                {t("Your practice quiz starts here", "Το κουίζ εξάσκησής σου ξεκινά εδώ")}
              </h2>
              <p className="mt-2 max-w-sm text-[12px] leading-relaxed text-muted-foreground">
                {t(
                  "Pick your subject and difficulty, then generate a quiz. You'll get instant feedback and a clear explanation for every answer.",
                  "Διάλεξε μάθημα και δυσκολία και μετά δημιούργησε ένα κουίζ. Θα πάρεις άμεση ανατροφοδότηση και καθαρή εξήγηση για κάθε απάντηση.",
                )}
              </p>

              <div className="mt-7 w-full max-w-sm rounded-2xl border border-border bg-background/60 p-4 text-left">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold">
                    {t("Sample question", "Δείγμα ερώτησης")}
                  </p>
                  <Badge variant="primary">{t("Preview", "Προεπισκόπηση")}</Badge>
                </div>
                <p className="mt-2 text-[11.5px] font-medium">
                  {t(
                    "Which organelle produces ATP in a cell?",
                    "Ποιο οργανίδιο παράγει ATP στο κύτταρο;",
                  )}
                </p>
                <div className="mt-2 space-y-1.5">
                  {[
                    t("Nucleus", "Πυρήνας"),
                    t("Mitochondrion", "Μιτοχόνδριο"),
                    t("Golgi apparatus", "Συσκευή Golgi"),
                  ].map((option, index) => (
                    <div
                      key={option}
                      className={cn(
                        "flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[10.5px]",
                        index === 1
                          ? "border-success/30 bg-success-soft text-success"
                          : "border-border text-muted-foreground",
                      )}
                    >
                      <span className="grid size-4 place-items-center rounded-full border border-current text-[8px] font-bold">
                        {String.fromCharCode(65 + index)}
                      </span>
                      {option}
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-5 text-[10px] text-muted-foreground">
                {t("Choose your options on the left to begin.", "Διάλεξε τις επιλογές σου στα αριστερά για να ξεκινήσεις.")}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
