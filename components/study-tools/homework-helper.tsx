/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useId, useMemo, useRef, useState, type DragEvent } from "react";
import {
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCopy,
  FileText,
  ImagePlus,
  Lightbulb,
  Loader2,
  ScanLine,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { useStudent } from "@/components/providers/student-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, Select, Textarea } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { ToolDemoNotice } from "@/components/study-tools/tool-demo-notice";
import { GRADES_BY_LEVEL, SUBJECTS } from "@/lib/constants";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const MAX_SIZE = 10 * 1024 * 1024;

function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function UploadZone({
  id,
  kind,
  file,
  onFile,
  onRemove,
  error,
}: {
  id: string;
  kind: "image" | "document";
  file: File | null;
  onFile: (file: File) => void;
  onRemove: () => void;
  error?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const isImage = kind === "image";
  const preview = useMemo(
    () => (file && isImage ? URL.createObjectURL(file) : null),
    [file, isImage],
  );

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    const dropped = event.dataTransfer.files?.[0];
    if (dropped) onFile(dropped);
  }

  return (
    <div>
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "relative rounded-2xl border border-dashed p-3 transition-colors",
          dragging
            ? "border-primary bg-primary-soft"
            : "border-input bg-background/50 hover:border-primary/40",
        )}
      >
        <input
          ref={inputRef}
          id={id}
          type="file"
          className="sr-only"
          accept={isImage ? "image/*" : ".pdf,.doc,.docx,.txt,image/*"}
          onChange={(event) => {
            const selected = event.target.files?.[0];
            if (selected) onFile(selected);
            event.target.value = "";
          }}
          aria-describedby={`${id}-hint`}
        />

        {file ? (
          <div className="flex items-center gap-2.5">
            {preview ? (
              <img
                src={preview}
                alt="Preview of selected homework photo"
                className="size-11 shrink-0 rounded-lg object-cover"
              />
            ) : (
              <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
                <FileText className="size-5" aria-hidden="true" />
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11.5px] font-medium">{file.name}</p>
              <p className="text-[10px] text-muted-foreground">
                {formatSize(file.size)} · ready to analyse
              </p>
            </div>
            <button
              type="button"
              onClick={onRemove}
              aria-label={`Remove ${file.name}`}
              className="grid size-7 shrink-0 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-danger-soft hover:text-danger"
            >
              <Trash2 className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex w-full items-center gap-2.5 text-left"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">
              {isImage ? (
                <ImagePlus className="size-4" aria-hidden="true" />
              ) : (
                <Upload className="size-4" aria-hidden="true" />
              )}
            </span>
            <span className="min-w-0">
              <span className="block text-[11.5px] font-semibold">
                {isImage ? "Upload a photo" : "Upload a file"}
              </span>
              <span id={`${id}-hint`} className="block text-[9.5px] text-muted-foreground">
                {isImage ? "JPG or PNG · max 10 MB" : "PDF, DOCX or TXT · max 10 MB"}
              </span>
            </span>
          </button>
        )}
      </div>
      {error ? (
        <p role="alert" className="mt-1 text-[10.5px] font-medium text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const explanationSteps = [
  {
    title: "Identify what the question gives you",
    body: "Read the problem twice and write down the known values, the unknown quantity, and any units. In the sample equation, the expression is already in standard quadratic form.",
  },
  {
    title: "Choose a method deliberately",
    body: "Check whether the quadratic factorises cleanly. Here the numbers multiply to +6 and add to −5, so factorising is the fastest route.",
  },
  {
    title: "Work through each step",
    body: "Rewrite as (x − 2)(x − 3) = 0, then set each factor to zero. This gives x = 2 or x = 3. Show each line clearly so marks are easy to award.",
  },
  {
    title: "Check the answer",
    body: "Substitute both values back into the original equation. Both should satisfy it. If not, recheck the signs when factorising.",
  },
];

export function HomeworkHelper() {
  const { student } = useStudent();
  const { lang, t } = useI18n();
  const baseId = useId();
  const [question, setQuestion] = useState("");
  const [subject, setSubject] = useState<string>("Mathematics");
  const [grade, setGrade] = useState(student.grade);
  const [image, setImage] = useState<File | null>(null);
  const [document, setDocument] = useState<File | null>(null);
  const [imageError, setImageError] = useState("");
  const [docError, setDocError] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(false);
  const [copied, setCopied] = useState(false);
  const [aiExplanation, setAiExplanation] = useState("");

  const grades = GRADES_BY_LEVEL[student.level];

  function validateFile(file: File): string | undefined {
    if (file.size > MAX_SIZE) return "This file is larger than 10 MB.";
    return undefined;
  }

  function handleImage(file: File) {
    const validation = validateFile(file);
    if (validation) {
      setImageError(validation);
      return;
    }
    if (!file.type.startsWith("image/")) {
      setImageError("Please choose a JPG or PNG image.");
      return;
    }
    setImageError("");
    setImage(file);
  }

  function handleDocument(file: File) {
    const validation = validateFile(file);
    if (validation) {
      setDocError(validation);
      return;
    }
    setDocError("");
    setDocument(file);
  }

  async function handleGenerate() {
    setError("");
    setCopied(false);
    setAiExplanation("");
    if (!question.trim() && !image && !document) {
      setError(t("Add a question, a photo or a file so StudyAI has something to work with.", "Πρόσθεσε μια ερώτηση, φωτογραφία ή αρχείο ώστε το StudyAI να έχει υλικό."));
      return;
    }
    setLoading(true);
    setResult(false);
    try {
      const res = await fetch("/api/ai/homework", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, subject, grade, lang }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || typeof json.content !== "string") throw new Error(json.error || "AI error");
      setAiExplanation(json.content);
      setResult(true);
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 900));
      setResult(true);
    } finally {
      setLoading(false);
    }
  }

  async function copyExplanation() {
    const text = aiExplanation || `StudyAI demo explanation\n\n${explanationSteps.map((step, index) => `${index + 1}. ${step.title}\n${step.body}`).join("\n\n")}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Copying is unavailable in this browser.");
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card>
        <CardHeader className="pb-4">
          <CardTitle>Ask for help</CardTitle>
          <CardDescription>
            Upload your homework and StudyAI will explain the method step by step.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <UploadZone
              id={`${baseId}-image`}
              kind="image"
              file={image}
              onFile={handleImage}
              onRemove={() => setImage(null)}
              error={imageError}
            />
            <UploadZone
              id={`${baseId}-document`}
              kind="document"
              file={document}
              onFile={handleDocument}
              onRemove={() => setDocument(null)}
              error={docError}
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="h-px flex-1 bg-border" aria-hidden="true" />
            <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
              or type it
            </span>
            <span className="h-px flex-1 bg-border" aria-hidden="true" />
          </div>

          <Field
            label="Your question"
            htmlFor="homework-question"
            hint="Include what you have tried so far if you can."
          >
            <Textarea
              id="homework-question"
              value={question}
              onChange={(event) => {
                setQuestion(event.target.value);
                setError("");
              }}
              placeholder="e.g. I don't understand how to factorise x² − 5x + 6 = 0…"
              className="min-h-24"
              maxLength={2000}
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Subject" htmlFor="homework-subject">
              <Select
                id="homework-subject"
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
              >
                {SUBJECTS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Grade" htmlFor="homework-grade">
              <Select
                id="homework-grade"
                value={grade}
                onChange={(event) => setGrade(event.target.value)}
              >
                {grades.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>
            </Field>
          </div>

          {error ? (
            <p role="alert" className="text-[11px] font-medium text-danger">
              {error}
            </p>
          ) : null}

          <Button
            onClick={handleGenerate}
            loading={loading}
            size="lg"
            className="w-full"
            disabled={loading}
          >
            {loading ? (
              "Working through it…"
            ) : (
              <>
                <Sparkles className="size-4" aria-hidden="true" />
                Explain step by step
              </>
            )}
          </Button>

          <ToolDemoNotice>
            Uploads stay in your browser in this demo. No file is sent to a server
            and the explanation is sample content.
          </ToolDemoNotice>
        </CardContent>
      </Card>

      <Card className="flex flex-col">
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <CardTitle>Explanation preview</CardTitle>
              <CardDescription>
                {loading
                  ? "Building a clear, step-by-step explanation…"
                  : result
                    ? "Sample explanation · not generated from your upload"
                    : "Your guided answer will appear here."}
              </CardDescription>
            </div>
            {result ? (
              <Badge variant="primary">Ready</Badge>
            ) : loading ? (
              <Badge variant="warning">
                <Loader2 className="size-3 animate-spin" aria-hidden="true" />
                Thinking
              </Badge>
            ) : (
              <Badge variant="outline">Waiting</Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col">
          {loading ? (
            <div className="space-y-4" aria-busy="true" aria-label="Generating explanation">
              <div className="space-y-2">
                <Skeleton className="h-3.5 w-3/4" />
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-3.5 w-5/6" />
              </div>
              {[1, 2, 3].map((item) => (
                <div key={item} className="flex gap-3">
                  <Skeleton className="size-7 shrink-0 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-3.5 w-1/2" />
                    <Skeleton className="h-3 w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : result ? (
            <div className="flex flex-1 flex-col">
              <div className="rounded-xl bg-muted/60 p-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                  Your question
                </p>
                <p className="mt-1 line-clamp-3 text-[11.5px] leading-relaxed">
                  {question.trim() ||
                    image?.name ||
                    document?.name ||
                    "Homework question"}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <Badge variant="outline">{subject}</Badge>
                  <Badge variant="outline">{grade}</Badge>
                  {image ? <Badge variant="primary">Photo attached</Badge> : null}
                  {document ? <Badge variant="primary">File attached</Badge> : null}
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-xl bg-primary-soft text-primary">
                  <Lightbulb className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[12.5px] font-semibold">{aiExplanation ? t("AI explanation", "Εξήγηση AI") : "Factorising a quadratic"}</p>
                  <p className="text-[10px] text-muted-foreground">
                    {aiExplanation ? t("Generated for your question", "Δημιουργήθηκε για την ερώτησή σου") : "Worked method ? sample structure"}
                  </p>
                </div>
              </div>

              {aiExplanation ? (
                <div className="mt-3 whitespace-pre-wrap rounded-xl bg-muted/50 p-3 text-[11.5px] leading-relaxed text-foreground/90">{aiExplanation}</div>
              ) : (
              <ol className="mt-3 space-y-3">
                {explanationSteps.map((step, index) => (
                  <li key={step.title} className="flex gap-3">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary-soft text-[10px] font-bold text-primary">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-[11.5px] font-semibold">{step.title}</p>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              )}

              <div className="mt-4 rounded-xl border border-success/20 bg-success-soft p-3">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold text-success">
                  <CheckCircle2 className="size-3.5" aria-hidden="true" />
                  Key idea to remember
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                  If a quadratic can be written as a product of two brackets, set
                  each bracket equal to zero. Always substitute back to check.
                </p>
              </div>

              <div className="mt-auto flex flex-col gap-2 pt-4 sm:flex-row">
                <Button variant="outline" size="sm" onClick={copyExplanation} className="flex-1">
                  {copied ? (
                    <>
                      <Check className="size-3.5" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <ClipboardCopy className="size-3.5" aria-hidden="true" />
                      Copy explanation
                    </>
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setResult(false);
                    setQuestion("");
                    setImage(null);
                    setDocument(null);
                  }}
                  className="flex-1"
                >
                  Try another question
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-background/40 px-6 py-12 text-center">
              <span className="grid size-14 place-items-center rounded-2xl bg-primary-soft text-primary">
                <ScanLine className="size-6" aria-hidden="true" />
              </span>
              <p className="mt-4 text-[13px] font-semibold">Ready when you are</p>
              <p className="mt-1 max-w-xs text-[11.5px] leading-relaxed text-muted-foreground">
                Snap a photo, drop a file or type a question. You&apos;ll get the
                method, the reasoning and a way to check your work.
              </p>
              <div className="mt-5 flex items-center gap-4 text-[10px] text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <BookOpen className="size-3" aria-hidden="true" />
                  Guided steps
                </span>
                <span className="inline-flex items-center gap-1">
                  <Check className="size-3" aria-hidden="true" />
                  No shortcuts
                </span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
