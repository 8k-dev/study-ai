"use client";

import { useRef, useState, type DragEvent } from "react";
import {
  ArrowLeftRight,
  Check,
  ClipboardCopy,
  Download,
  FileText,
  FileUp,
  Languages,
  Sparkles,
  Trash2,
  Wand2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, Select, Textarea } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import { ToolDemoNotice } from "@/components/study-tools/tool-demo-notice";
import { cn } from "@/lib/utils";

const EXAMPLE_TEXT = `Photosynthesis is the process by which green plants, algae and some bacteria convert light energy into chemical energy. It takes place mainly in the chloroplasts of leaf cells, where the pigment chlorophyll absorbs sunlight.

The process has two main stages. In the light-dependent reactions, water molecules are split to release oxygen, and energy is captured in ATP and NADPH. In the light-independent reactions, also called the Calvin cycle, carbon dioxide is fixed and used to build glucose.

The overall equation is: 6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂. Glucose provides energy for growth and is stored as starch. Photosynthesis also produces the oxygen that most living organisms need to survive.`;

type Length = "Short" | "Medium" | "Detailed";
type Format = "Bullet points" | "Paragraph" | "Key terms";
type SummaryLanguage = "en" | "el";

const english = {
  bullets: [
    "Photosynthesis converts light energy into chemical energy in plants, algae and some bacteria.",
    "It happens in chloroplasts, where chlorophyll absorbs sunlight.",
    "The light-dependent reactions split water, release oxygen and produce ATP and NADPH.",
    "The Calvin cycle uses carbon dioxide and that energy to build glucose.",
    "The overall equation is 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂.",
    "Glucose fuels growth and is stored as starch; oxygen supports most life on Earth.",
  ],
  paragraphs: [
    "Photosynthesis is the process plants use to turn light energy into chemical energy. Inside chloroplasts, chlorophyll captures sunlight and drives two linked stages: the light-dependent reactions, which split water and release oxygen, and the Calvin cycle, which uses carbon dioxide to build glucose.",
    "The glucose produced stores energy for growth and can be converted into starch. Photosynthesis also releases the oxygen that most living organisms depend on, making it the foundation of almost every food chain.",
    "The balanced equation summarises the process: six molecules of carbon dioxide and six of water, powered by light, produce one molecule of glucose and six molecules of oxygen.",
  ],
  terms: [
    ["Chlorophyll", "The green pigment that absorbs light energy in chloroplasts."],
    ["Chloroplast", "The organelle where photosynthesis takes place."],
    ["Light-dependent reactions", "The first stage, where water is split and ATP and NADPH are made."],
    ["Calvin cycle", "The light-independent stage that fixes carbon dioxide into glucose."],
    ["Glucose", "The sugar produced, used for energy and stored as starch."],
    ["Stomata", "Pores in leaves that allow carbon dioxide in and oxygen out."],
  ],
};

const greek = {
  bullets: [
    "Η φωτοσύνθεση μετατρέπει τη φωτεινή ενέργεια σε χημική ενέργεια στα φυτά.",
    "Πραγματοποιείται στους χλωροπλάστες, όπου η χλωροφύλλη απορροφά το φως.",
    "Οι φωτοεξαρτώμενες αντιδράσεις διασπούν το νερό και απελευθερώνουν οξυγόνο.",
    "Ο κύκλος του Calvin δεσμεύει διοξείδιο του άνθρακα και παράγει γλυκόζη.",
    "Η συνολική εξίσωση είναι: 6CO₂ + 6H₂O + φως → C₆H₁₂O₆ + 6O₂.",
    "Η γλυκόζη αποθηκεύεται ως άμυλο και το οξυγόνο στηρίζει τη ζωή στη Γη.",
  ],
  paragraphs: [
    "Η φωτοσύνθεση είναι η διαδικασία με την οποία τα φυτά μετατρέπουν τη φωτεινή ενέργεια σε χημική. Στους χλωροπλάστες, η χλωροφύλλη απορροφά το ηλιακό φως και τροφοδοτεί δύο στάδια: τις φωτοεξαρτώμενες αντιδράσεις και τον κύκλο του Calvin.",
    "Η γλυκόζη που παράγεται παρέχει ενέργεια για την ανάπτυξη του φυτού και αποθηκεύεται ως άμυλο. Παράλληλα, απελευθερώνεται το οξυγόνο που χρειάζονται οι περισσότεροι οργανισμοί.",
  ],
  terms: [
    ["Χλωροφύλλη", "Η πράσινη χρωστική που απορροφά το φως."],
    ["Χλωροπλάστης", "Το οργανίδιο όπου γίνεται η φωτοσύνθεση."],
    ["Φωτοεξαρτώμενες αντιδράσεις", "Το πρώτο στάδιο, όπου διασπάται το νερό."],
    ["Κύκλος του Calvin", "Το στάδιο που δεσμεύει CO₂ και παράγει γλυκόζη."],
    ["Γλυκόζη", "Το σάκχαρο που χρησιμοποιείται για ενέργεια."],
    ["Στόματα", "Πόροι των φύλλων για την ανταλλαγή αερίων."],
  ],
};

function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function LessonSummariser() {
  const [mode, setMode] = useState<"text" | "document">("text");
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const [length, setLength] = useState<Length>("Medium");
  const [format, setFormat] = useState<Format>("Bullet points");
  const [language, setLanguage] = useState<SummaryLanguage>("en");
  const [includeTerms, setIncludeTerms] = useState(true);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [aiSummary, setAiSummary] = useState("");
  const [meta, setMeta] = useState<{ length: Length; format: Format; language: SummaryLanguage }>({
    length: "Medium",
    format: "Bullet points",
    language: "en",
  });

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  function handleFile(selected: File) {
    if (selected.size > 15 * 1024 * 1024) {
      setFileError("Please choose a file smaller than 15 MB.");
      return;
    }
    setFileError("");
    setFile(selected);
  }

  function onDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    const dropped = event.dataTransfer.files?.[0];
    if (dropped) handleFile(dropped);
  }

  async function generate() {
    setError("");
    setAiSummary("");
    if (mode === "text" && text.trim().length < 40) {
      setError("Add at least a few sentences (40 characters) to summarise.");
      return;
    }
    if (mode === "document" && !file) {
      setError("Choose a document to summarise.");
      return;
    }
    setLoading(true);
    setResult(false);
    setMeta({ length, format, language });
    try {
      const source = mode === "text" ? text : `Document: ${file?.name || "uploaded file"}. ${text ? `Notes: ${text}` : "Summarize the likely key points for a student based on the title/context provided."}`;
      const res = await fetch("/api/ai/summarise", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: source, lang: language, length, format, includeTerms }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || typeof json.content !== "string") throw new Error(json.error || "AI error");
      setAiSummary(json.content);
      setResult(true);
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 900));
      setResult(true);
    } finally {
      setLoading(false);
    }
  }

  const data = meta.language === "el" ? greek : english;
  const bulletCount = meta.length === "Short" ? 3 : meta.length === "Medium" ? 5 : 6;

  const demoSummaryText =
    meta.format === "Bullet points"
      ? data.bullets
          .slice(0, bulletCount)
          .map((item) => `? ${item}`)
          .join("\n")
      : meta.format === "Paragraph"
        ? data.paragraphs
            .slice(0, meta.length === "Short" ? 1 : meta.length === "Medium" ? 2 : 3)
            .join("\n\n")
        : data.terms
            .slice(0, meta.length === "Short" ? 3 : meta.length === "Medium" ? 4 : 6)
            .map(([term, definition]) => `${term}: ${definition}`)
            .join("\n");
  const summaryText = aiSummary || demoSummaryText;

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Copying is unavailable in this browser.");
    }
  }

  function downloadSummary() {
    const blob = new Blob([`StudyAI summary (demo)\n\n${summaryText}`], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "studyai-summary.txt";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid items-start gap-5 xl:grid-cols-2">
      <Card>
        <CardHeader className="pb-4">
          <CardTitle>Source material</CardTitle>
          <CardDescription>
            Paste your notes or upload a document. Choose how you want it
            condensed.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-1 rounded-full border border-border bg-muted/60 p-1">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "text"}
              onClick={() => setMode("text")}
              className={cn(
                "rounded-full py-1.5 text-[11.5px] font-semibold transition-colors",
                mode === "text"
                  ? "bg-card text-foreground shadow-soft"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <FileText className="mr-1.5 inline size-3.5" aria-hidden="true" />
              Paste text
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "document"}
              onClick={() => setMode("document")}
              className={cn(
                "rounded-full py-1.5 text-[11.5px] font-semibold transition-colors",
                mode === "document"
                  ? "bg-card text-foreground shadow-soft"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <FileUp className="mr-1.5 inline size-3.5" aria-hidden="true" />
              Upload document
            </button>
          </div>

          {mode === "text" ? (
            <div role="tabpanel" aria-label="Paste text">
              <Field label="Your notes or lesson text" htmlFor="summary-source">
                <Textarea
                  id="summary-source"
                  value={text}
                  onChange={(event) => {
                    setText(event.target.value);
                    setError("");
                  }}
                  placeholder="Paste a chapter, your class notes, or an article…"
                  className="min-h-[180px]"
                  maxLength={12000}
                />
              </Field>
              <div className="mt-1.5 flex items-center justify-between gap-2">
                <p className="text-[10px] text-muted-foreground">
                  {wordCount} words · {text.length}/12,000 characters
                </p>
                <button
                  type="button"
                  onClick={() => setText(EXAMPLE_TEXT)}
                  className="text-[10.5px] font-semibold text-primary hover:underline"
                >
                  Load example text
                </button>
              </div>
            </div>
          ) : (
            <div role="tabpanel" aria-label="Upload document">
              <input
                ref={inputRef}
                id="summary-file"
                type="file"
                className="sr-only"
                accept=".pdf,.doc,.docx,.txt,.md"
                onChange={(event) => {
                  const selected = event.target.files?.[0];
                  if (selected) handleFile(selected);
                  event.target.value = "";
                }}
              />
              <div
                onDragOver={(event) => {
                  event.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={onDrop}
                className={cn(
                  "rounded-2xl border border-dashed px-4 py-8 text-center transition-colors",
                  dragging
                    ? "border-primary bg-primary-soft"
                    : "border-input bg-background/50 hover:border-primary/40",
                )}
              >
                {file ? (
                  <div className="flex items-center gap-3 text-left">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                      <FileText className="size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12px] font-semibold">{file.name}</p>
                      <p className="text-[10px] text-muted-foreground">
                        {formatSize(file.size)} · ready
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFile(null)}
                      aria-label={`Remove ${file.name}`}
                      className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-danger-soft hover:text-danger"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <>
                    <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-muted text-muted-foreground">
                      <FileUp className="size-5" aria-hidden="true" />
                    </span>
                    <p className="mt-3 text-[12px] font-semibold">
                      Drag a file here, or{" "}
                      <button
                        type="button"
                        onClick={() => inputRef.current?.click()}
                        className="text-primary hover:underline"
                      >
                        browse
                      </button>
                    </p>
                    <p className="mt-1 text-[10px] text-muted-foreground">
                      PDF, DOCX, TXT or MD · up to 15 MB
                    </p>
                  </>
                )}
              </div>
              {fileError ? (
                <p role="alert" className="mt-1.5 text-[10.5px] font-medium text-danger">
                  {fileError}
                </p>
              ) : null}
            </div>
          )}

          <div className="space-y-4 rounded-2xl border border-border bg-background/40 p-3.5">
            <div>
              <p className="mb-1.5 text-[12px] font-medium">Summary length</p>
              <div className="grid grid-cols-3 gap-1.5">
                {(["Short", "Medium", "Detailed"] as Length[]).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setLength(option)}
                    aria-pressed={length === option}
                    className={cn(
                      "rounded-lg border py-1.5 text-[10.5px] font-medium transition-colors",
                      length === option
                        ? "border-primary bg-primary-soft text-primary"
                        : "border-border bg-card text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-1.5 text-[12px] font-medium">Format</p>
              <div className="grid grid-cols-3 gap-1.5">
                {(["Bullet points", "Paragraph", "Key terms"] as Format[]).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFormat(option)}
                    aria-pressed={format === option}
                    className={cn(
                      "rounded-lg border py-1.5 text-[10.5px] font-medium transition-colors",
                      format === option
                        ? "border-primary bg-primary-soft text-primary"
                        : "border-border bg-card text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <Field label="Summary language" htmlFor="summary-language">
              <Select
                id="summary-language"
                value={language}
                onChange={(event) => setLanguage(event.target.value as SummaryLanguage)}
                className="h-10"
              >
                <option value="en">English</option>
                <option value="el">Greek (Ελληνικά)</option>
              </Select>
            </Field>

            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[12px] font-medium">Include key terms</p>
                <p className="text-[10px] text-muted-foreground">
                  Add a short glossary to your summary.
                </p>
              </div>
              <Switch
                checked={includeTerms}
                onCheckedChange={setIncludeTerms}
                label="Include key terms in summary"
              />
            </div>
          </div>

          {error ? (
            <p role="alert" className="text-[11px] font-medium text-danger">
              {error}
            </p>
          ) : null}

          <Button onClick={generate} loading={loading} size="lg" className="w-full">
            {loading ? (
              "Summarising…"
            ) : (
              <>
                <Wand2 className="size-4" aria-hidden="true" />
                Generate summary
              </>
            )}
          </Button>

          <ToolDemoNotice>
            This demo summarises a sample photosynthesis passage. Uploaded files
            are not read or sent anywhere yet.
          </ToolDemoNotice>
        </CardContent>
      </Card>

      <Card className="flex min-h-[560px] flex-col">
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <CardTitle>Summary</CardTitle>
              <CardDescription>
                {loading
                  ? "Finding the key ideas…"
                  : result
                    ? `${meta.length} · ${meta.format} · ${meta.language === "el" ? "Greek" : "English"}`
                    : "Your clear, structured summary will appear here."}
              </CardDescription>
            </div>
            {result ? (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={copySummary}
                  aria-label="Copy summary"
                  title="Copy summary"
                  className="grid size-8 place-items-center rounded-lg border border-border text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  {copied ? (
                    <Check className="size-3.5 text-success" aria-hidden="true" />
                  ) : (
                    <ClipboardCopy className="size-3.5" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={downloadSummary}
                  aria-label="Download summary"
                  title="Download summary"
                  className="grid size-8 place-items-center rounded-lg border border-border text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <Download className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <Badge variant={loading ? "warning" : "outline"}>
                {loading ? "Working" : "Waiting"}
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col">
          {loading ? (
            <div className="space-y-3" aria-busy="true" aria-label="Generating summary">
              <Skeleton className="h-3.5 w-2/3" />
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-11/12" />
              <Skeleton className="h-3 w-4/5" />
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-3/4" />
              <div className="pt-4">
                <Skeleton className="h-24 w-full rounded-2xl" />
              </div>
            </div>
          ) : result ? (
            <div className="flex flex-1 flex-col">
              <div className="flex items-center gap-2">
                <Badge variant="primary">
                  <Sparkles className="size-3" aria-hidden="true" />
                  {aiSummary ? (meta.language === "el" ? "?????? AI" : "AI summary") : "Sample summary"}
                </Badge>
                <span className="text-[10px] text-muted-foreground">
                  {aiSummary ? (meta.language === "el" ? "????????????? ?? AI" : "Generated with AI") : (meta.language === "el" ? "???????? ? demo content" : "English ? demo content")}
                </span>
              </div>

              <div className="mt-4 flex-1">
                {aiSummary ? (
                  <div className="whitespace-pre-wrap text-[12px] leading-[1.75] text-foreground/90">{aiSummary}</div>
                ) : meta.format === "Bullet points" ? (
                  <ul className="space-y-2.5">
                    {data.bullets.slice(0, bulletCount).map((item) => (
                      <li key={item} className="flex gap-2.5 text-[12px] leading-relaxed">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : meta.format === "Paragraph" ? (
                  <div className="space-y-3">
                    {data.paragraphs
                      .slice(0, meta.length === "Short" ? 1 : meta.length === "Medium" ? 2 : 3)
                      .map((paragraph) => (
                        <p key={paragraph.slice(0, 20)} className="text-[12px] leading-[1.75] text-muted-foreground">
                          {paragraph}
                        </p>
                      ))}
                  </div>
                ) : (
                  <dl className="space-y-3">
                    {data.terms
                      .slice(0, meta.length === "Short" ? 3 : meta.length === "Medium" ? 4 : 6)
                      .map(([term, definition]) => (
                        <div key={term} className="rounded-xl border border-border bg-background/50 px-3 py-2.5">
                          <dt className="text-[11.5px] font-semibold text-primary">{term}</dt>
                          <dd className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                            {definition}
                          </dd>
                        </div>
                      ))}
                  </dl>
                )}
              </div>

              {includeTerms && meta.format !== "Key terms" ? (
                <div className="mt-5 rounded-xl border border-border bg-muted/40 p-3.5">
                  <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                    <Languages className="size-3" aria-hidden="true" />
                    Key terms
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {data.terms.slice(0, 4).map(([term]) => (
                      <span
                        key={term}
                        className="rounded-full border border-border bg-card px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
                      >
                        {term}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="mt-auto space-y-3 pt-5">
                <div className="flex items-center justify-between gap-3 text-[10px] text-muted-foreground">
                  <span>{summaryText.trim().split(/\s+/).length} words</span>
                  <span>≈ {Math.max(1, Math.round(summaryText.split(/\s+/).length / 200))} min read</span>
                </div>
                <ToolDemoNotice>
                  The summary above is pre-written sample content and does not
                  reflect your input yet. AI connection is Phase 2.
                </ToolDemoNotice>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={copySummary} className="flex-1">
                    {copied ? <Check className="size-3.5" aria-hidden="true" /> : <ClipboardCopy className="size-3.5" aria-hidden="true" />}
                    {copied ? "Copied" : "Copy"}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setResult(false)}
                    className="flex-1"
                  >
                    <ArrowLeftRight className="size-3.5" aria-hidden="true" />
                    Start over
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-background/40 px-6 py-12 text-center">
              <span className="grid size-14 place-items-center rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400">
                <FileText className="size-6" aria-hidden="true" />
              </span>
              <p className="mt-4 text-[13px] font-semibold">Turn long notes into clarity</p>
              <p className="mt-1 max-w-xs text-[11.5px] leading-relaxed text-muted-foreground">
                Choose your length, format and language. StudyAI will surface the
                ideas that matter for your next lesson.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-[10px] text-muted-foreground">
                <span className="rounded-full border border-border px-2 py-0.5">Bullet points</span>
                <span className="rounded-full border border-border px-2 py-0.5">Key terms</span>
                <span className="rounded-full border border-border px-2 py-0.5">Greek &amp; English</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
