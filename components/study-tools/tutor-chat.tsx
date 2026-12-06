"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  History,
  MessageSquarePlus,
  RotateCcw,
  SendHorizontal,
  Sparkles,
} from "lucide-react";
import { useStudent } from "@/components/providers/student-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/input";
import { ToolDemoNotice } from "@/components/study-tools/tool-demo-notice";
import { getSuggestedQuestions, getTutorThreads } from "@/lib/demo-data";
import { useI18n, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { ChatMessage, ChatThread } from "@/types";

function uid(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function clock() {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

function demoReply(input: string, firstName: string, lang: Lang) {
  const question = input.toLowerCase();

  if (question.includes("photosynthesis") || question.includes("φωτοσυνθ")) {
    if (lang === "el") {
      return `Σκέψου τη φωτοσύνθεση σαν μια συνταγή που εκτελούν τα φυτά με το φως του ήλιου, ${firstName}.\n\n**Τα υλικά:** διοξείδιο του άνθρακα από τον αέρα, νερό από το χώμα και ενέργεια από το φως.\n\n**Η διαδικασία:** οι χλωροπλάστες στα φύλλα αιχμαλωτίζουν το φως και μετατρέπουν τα υλικά σε γλυκόζη και οξυγόνο.\n\n**Η εξίσωση:** 6CO₂ + 6H₂O + φως → C₆H₁₂O₆ + 6O₂\n\n**Γιατί έχει σημασία:** η γλυκόζη αποθηκεύει την ενέργεια από την οποία εξαρτάται σχεδόν κάθε τροφική αλυσίδα. Θέλεις να δοκιμάσεις τις γνώσεις σου με μια γρήγορη ερώτηση;`;
    }
    return `Think of photosynthesis as a recipe that plants run using sunlight, ${firstName}.\n\n**The ingredients:** carbon dioxide from the air, water from the soil, and light energy from the sun.\n\n**The process:** chloroplasts in the leaves capture light and use it to turn those ingredients into glucose and oxygen.\n\n**The equation:** 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂\n\n**Why it matters:** glucose stores the energy that almost every food chain depends on. Want to test yourself with a quick question?`;
  }

  if (
    question.includes("quadratic") ||
    question.includes("equation") ||
    question.includes("εξίσωσ") ||
    question.includes("εξισωσ") ||
    question.includes("τριώνυμ") ||
    question.includes("τριωνυμ") ||
    question.includes("τετραγων")
  ) {
    if (lang === "el") {
      return `Ας το λύσουμε μαζί, ${firstName}. Για ένα τριώνυμο όπως x² − 5x + 6 = 0:\n\n**Βήμα 1 — Αναγνώρισε τη μορφή.** Ταιριάζει με ax² + bx + c = 0, όπου a = 1, b = −5, c = 6.\n\n**Βήμα 2 — Βρες δύο αριθμούς** που πολλαπλασιάζονται σε +6 και αθροίζονται σε −5. Είναι το −2 και το −3.\n\n**Βήμα 3 — Παραγοντοποίησε.** (x − 2)(x − 3) = 0.\n\n**Βήμα 4 — Λύσε κάθε παρένθεση.** x = 2 ή x = 3.\n\n**Έλεγχος:** 2² − 5(2) + 6 = 0 ✓ και 3² − 5(3) + 6 = 0 ✓.\n\nΔοκίμασε τώρα αυτό: x² − 7x + 12 = 0. Ποιοι δύο αριθμοί ταιριάζουν;`;
    }
    return `Let's solve it together, ${firstName}. For a quadratic like x² − 5x + 6 = 0:\n\n**Step 1 — Identify the form.** It matches ax² + bx + c = 0 with a = 1, b = −5, c = 6.\n\n**Step 2 — Find two numbers** that multiply to +6 and add to −5. Those are −2 and −3.\n\n**Step 3 — Factorise.** (x − 2)(x − 3) = 0.\n\n**Step 4 — Solve each bracket.** x = 2 or x = 3.\n\n**Check:** 2² − 5(2) + 6 = 0 ✓ and 3² − 5(3) + 6 = 0 ✓.\n\nTry this one next: x² − 7x + 12 = 0. What two numbers work?`;
  }

  if (
    question.includes("study plan") ||
    question.includes("exam") ||
    question.includes("revision") ||
    question.includes("πλάνο") ||
    question.includes("πλανο") ||
    question.includes("εξετάσ") ||
    question.includes("εξετασ") ||
    question.includes("επανάληψ") ||
    question.includes("επαναληψ") ||
    question.includes("διάβασ") ||
    question.includes("διαβασ")
  ) {
    if (lang === "el") {
      return `Ορίστε ένα ήρεμο πλάνο επανάληψης που μπορείς να προσαρμόσεις, ${firstName}:\n\n**Ημέρες 1–2:** Ξαναδιάβασε τις σημειώσεις σου και μετά γράψε μια σύνοψη μιας σελίδας από μνήμης.\n\n**Ημέρες 3–4:** Κάνε 20 λεπτά ασκήσεων κάθε μέρα. Διόρθωσέ τες με ειλικρίνεια και σημείωσε κάθε λάθος.\n\n**Ημέρα 5:** Επισκέψου μόνο τα θέματα που έκανες λάθος, με ενεργητική ανάκληση.\n\n**Ημέρα 6:** Λύσε ένα ολόκληρο παλιό διαγώνισμα με χρονόμετρο.\n\n**Ημέρα 7:** Ελαφριά επανάληψη, κοιμήσου νωρίς και απόφυγε να στριμώξεις νέα ύλη.\n\nΣτόχευσε σε τρία συγκεντρωμένα διαστήματα των 25 λεπτών την ημέρα αντί για μία μεγάλη συνεδρία. Θέλεις να προσθέσω αυτές τις συνεδρίες στο πρόγραμμα μελέτης σου;`;
    }
    return `Here's a calm revision plan you can adapt, ${firstName}:\n\n**Days 1–2:** Re-read your notes, then write a one-page summary from memory.\n\n**Days 3–4:** Do 20 minutes of practice questions each day. Mark them honestly and note every mistake.\n\n**Day 5:** Revisit only the topics you got wrong, using active recall.\n\n**Day 6:** Complete one full past paper under timed conditions.\n\n**Day 7:** Light review, sleep early, and avoid cramming new material.\n\nAim for three focused 25-minute blocks per day rather than one long session. Would you like me to add these sessions to your study planner?`;
  }

  if (
    question.includes("war") ||
    question.includes("history") ||
    question.includes("πόλεμ") ||
    question.includes("πολεμ") ||
    question.includes("ιστορί") ||
    question.includes("ιστορι")
  ) {
    if (lang === "el") {
      return `Ένας χρήσιμος τρόπος να θυμάσαι τα αίτια του Α' Παγκοσμίου Πολέμου είναι το ακρωνύμιο **M.A.I.N.**, ${firstName}:\n\n• **Militarism (Μιλιταρισμός)** — κούρσα εξοπλισμών και αυξανόμενη επιρροή του στρατού.\n• **Alliances (Συμμαχίες)** — συνθήκες που έσυραν χώρες σε σύγκρουση.\n• **Imperialism (Ιμπεριαλισμός)** — ανταγωνισμός για αποικίες και επιρροή.\n• **Nationalism (Εθνικισμός)** — έντονη εθνική περηφάνια και ένταση στα Βαλκάνια.\n\nΗ άμεση αφορμή ήταν η δολοφονία του Αρχιδούκα Φραγκίσκου Φερδινάνδου στο Σαράγεβο το 1914. Τα βαθύτερα αίτια είχαν συσσωρευτεί για χρόνια. Θέλεις ένα χρονολόγιο της κρίσης του Ιουλίου;`;
    }
    return `A useful way to remember the causes of World War I is the acronym **M.A.I.N.**, ${firstName}:\n\n• **Militarism** — an arms race and growing military influence.\n• **Alliances** — treaties pulled countries into conflict.\n• **Imperialism** — competition for colonies and influence.\n• **Nationalism** — strong national pride and tension in the Balkans.\n\nThe immediate trigger was the assassination of Archduke Franz Ferdinand in Sarajevo in 1914. The deeper causes had been building for years. Would you like a timeline of the July Crisis?`;
  }

  if (lang === "el") {
    return `Καλή ερώτηση, ${firstName}. Ένας καλός τρόπος να την προσεγγίσεις είναι να τη χωρίσεις σε τρία μέρη:\n\n**1. Τι ξέρεις ήδη;** Γράψε τις ιδέες για τις οποίες νιώθεις σίγουρος ή σίγουρη.\n\n**2. Ποια είναι η βασική έννοια;** Προσπάθησε να την εξηγήσεις σε μία πρόταση χωρίς να κοιτάξεις τις σημειώσεις σου.\n\n**3. Πού είναι το κενό;** Βρες το ακριβές σημείο που σου φαίνεται ασαφές και ρώτησε ειδικά γι' αυτό.\n\nΣε αυτή την επίδειξη μπορώ να δώσω μόνο δείγματα απαντήσεων, αλλά στην πλήρη εμπειρία του StudyAI ο καθηγητής σου θα απαντά στην ακριβή ερώτησή σου, θα λαμβάνει υπόψη την τάξη και το πρόγραμμα σπουδών σου και θα προσαρμόζει την εξήγηση σε εσένα.\n\nΠοιο μάθημα και θέμα θα ήθελες να εξερευνήσεις μετά;`;
  }
  return `That's a thoughtful question, ${firstName}. A good way to approach it is to break it into three parts:\n\n**1. What do you already know?** Write down the ideas you're confident about.\n\n**2. What is the core concept?** Try to explain it in one sentence without looking at your notes.\n\n**3. Where is the gap?** Identify the exact step that feels unclear, then ask about that step specifically.\n\nIn this demo I can only give sample answers, but in the full StudyAI experience your tutor would respond to your exact question, use your grade and curriculum, and adapt the explanation to you.\n\nWhat subject and topic would you like to explore next?`;
}

function FormattedMessage({ content }: { content: string }) {
  const parts = content.split("**");
  return (
    <p className="whitespace-pre-wrap text-[12.5px] leading-[1.7] sm:text-[13px]">
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <strong key={index} className="font-semibold text-foreground">
            {part}
          </strong>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </p>
  );
}

export function TutorChat() {
  const { student } = useStudent();
  const { t, lang } = useI18n();
  const seedThreads = useCallback(
    () =>
      getTutorThreads(lang).map((thread) => ({
        ...thread,
        messages: [...thread.messages],
      })),
    [lang],
  );
  const [threads, setThreads] = useState<ChatThread[]>(seedThreads);
  const [activeId, setActiveId] = useState(() => getTutorThreads(lang)[0].id);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [error, setError] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastLangRef = useRef(lang);

  const active = threads.find((thread) => thread.id === activeId) ?? threads[0];
  const nowLabel = t("Now", "Τώρα");
  const newSessionTitle = t("New study session", "Νέα συνεδρία μελέτης");
  const generalSubject = t("General", "Γενικά");
  const suggestedQuestions = getSuggestedQuestions(lang);

  useEffect(() => {
    const node = scrollRef.current;
    if (node) node.scrollTo({ top: node.scrollHeight, behavior: "smooth" });
  }, [active?.messages.length, typing]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (lastLangRef.current === lang) return;
    lastLangRef.current = lang;
    if (timerRef.current) clearTimeout(timerRef.current);
    const next = getTutorThreads(lang).map((thread) => ({
      ...thread,
      messages: [...thread.messages],
    }));
    setThreads(next);
    setActiveId(next[0].id);
    setInput("");
    setError("");
    setTyping(false);
  }, [lang]);

  function appendMessage(threadId: string, message: ChatMessage) {
    setThreads((current) =>
      current.map((thread) =>
        thread.id === threadId
          ? {
              ...thread,
              updatedAt: nowLabel,
              title:
                thread.title === newSessionTitle
                  ? message.content.slice(0, 42) + (message.content.length > 42 ? "…" : "")
                  : thread.title,
              messages: [...thread.messages, message],
            }
          : thread,
      ),
    );
  }

  async function send(raw?: string) {
    const text = (raw ?? input).trim();
    if (!text) {
      setError(t("Type a question before sending.", "Γράψε μια ερώτηση πριν την αποστολή."));
      inputRef.current?.focus();
      return;
    }
    if (!active) return;

    setError("");
    setInput("");
    setTyping(true);
    const threadId = active.id;
    const userMsg = { id: uid("m"), role: "user" as const, content: text, createdAt: clock() };
    appendMessage(threadId, userMsg);

    try {
      const history = [...(active.messages || []), userMsg].map((m) => ({ role: m.role, content: m.content }));
      const res = await fetch("/api/ai/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history, lang }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || typeof json.content !== "string") throw new Error(json.error || "AI error");
      appendMessage(threadId, { id: uid("m"), role: "assistant", content: json.content, createdAt: clock() });
    } catch (e: any) {
      const msg = typeof e?.message === "string" ? e.message : "";
      if (msg.includes("AI not configured")) {
        appendMessage(threadId, { id: uid("m"), role: "assistant", content: demoReply(text, student.firstName, lang), createdAt: clock() });
      } else {
        appendMessage(threadId, {
          id: uid("m"),
          role: "assistant",
          content: lang === "el"
            ? `Συγγνώμη, δεν μπόρεσα να πάρω απάντηση από το AI αυτή τη στιγμή. ${msg ? `(${msg})` : "Δοκίμασε ξανά σε λίγο."}`
            : `Sorry, I couldn't get an AI response right now. ${msg ? `(${msg})` : "Please try again in a moment."}`,
          createdAt: clock(),
        });
      }
    } finally {
      setTyping(false);
    }
  }

  function createThread() {
    const thread: ChatThread = {
      id: uid("thread"),
      title: newSessionTitle,
      subject: generalSubject,
      updatedAt: nowLabel,
      messages: [
        {
          id: uid("m"),
          role: "assistant",
          content:
            lang === "el"
              ? `Γεια σου ${student.firstName}! Είμαι ο καθηγητής σου στο StudyAI. Ρώτησέ με ό,τι θέλεις από τα μαθήματά σου ή διάλεξε μία από τις προτάσεις παρακάτω για να ξεκινήσουμε.`
              : `Hi ${student.firstName}! I'm your StudyAI tutor. Ask me anything from your lessons, or pick one of the suggestions below to get started.`,
          createdAt: clock(),
        },
      ],
    };
    setThreads((current) => [thread, ...current]);
    setActiveId(thread.id);
    setTyping(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  }

  function resetThread() {
    if (!active) return;
    setThreads((current) =>
      current.map((thread) =>
        thread.id === active.id
          ? {
              ...thread,
              messages: [
                {
                  id: uid("m"),
                  role: "assistant",
                  content:
                    lang === "el"
                      ? `Νέα αρχή, ${student.firstName}. Τι θα ήθελες να καταλάβεις καλύτερα σήμερα;`
                      : `Fresh start, ${student.firstName}. What would you like to understand better today?`,
                  createdAt: clock(),
                },
              ],
            }
          : thread,
      ),
    );
    setTyping(false);
    setError("");
  }

  if (!active) return null;

  return (
    <div className="grid gap-4 xl:grid-cols-[272px_minmax(0,1fr)]">
      <aside className="hidden xl:block">
        <div className="flex h-[calc(100dvh-12rem)] min-h-[560px] flex-col rounded-[24px] border border-border bg-card shadow-soft">
          <div className="border-b border-border p-3">
            <Button onClick={createThread} className="w-full" size="sm">
              <MessageSquarePlus className="size-3.5" aria-hidden="true" />
              {t("New conversation", "Νέα συνομιλία")}
            </Button>
          </div>
          <div className="pretty-scrollbar flex-1 overflow-y-auto p-2">
            <p className="px-2 pb-1.5 pt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              {t("Recent conversations", "Πρόσφατες συνομιλίες")}
            </p>
            <ul className="space-y-0.5">
              {threads.map((thread) => {
                const selected = thread.id === active.id;
                const last = thread.messages[thread.messages.length - 1];
                return (
                  <li key={thread.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(thread.id)}
                      aria-current={selected ? "true" : undefined}
                      className={cn(
                        "w-full rounded-xl px-3 py-2.5 text-left transition-colors",
                        selected
                          ? "bg-primary-soft"
                          : "hover:bg-muted",
                      )}
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className={cn(
                            "size-1.5 shrink-0 rounded-full",
                            selected ? "bg-primary" : "bg-border",
                          )}
                        />
                        <span
                          className={cn(
                            "truncate text-[12px] font-semibold",
                            selected ? "text-primary" : "text-foreground",
                          )}
                        >
                          {thread.title}
                        </span>
                      </span>
                      <span className="mt-1 block truncate pl-3.5 text-[10px] text-muted-foreground">
                        {last?.content.replace(/\*\*/g, "") ?? ""}
                      </span>
                      <span className="mt-1 block pl-3.5 text-[9px] text-muted-foreground/60">
                        {thread.subject} · {thread.updatedAt}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="border-t border-border p-3">
            <div className="flex items-start gap-2 rounded-xl bg-muted/60 p-2.5 text-[10px] leading-relaxed text-muted-foreground">
              <History className="mt-0.5 size-3 shrink-0" aria-hidden="true" />
              {t(
                "Conversations are stored in memory for this demo and reset on refresh.",
                "Οι συνομιλίες αποθηκεύονται στη μνήμη για αυτή την επίδειξη και μηδενίζονται όταν ανανεώσεις.",
              )}
            </div>
          </div>
        </div>
      </aside>

      <section
        aria-label={t("AI Tutor conversation", "Συνομιλία με τον καθηγητή AI")}
        className="flex h-[calc(100dvh-15rem)] min-h-[540px] flex-col overflow-hidden rounded-[24px] border border-border bg-card shadow-soft lg:h-[calc(100dvh-12rem)]"
      >
        <div className="flex flex-wrap items-center gap-2 border-b border-border px-3 py-2.5 sm:px-4">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#0A84FF] to-[#5E5CE6] text-white">
            <Sparkles className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[12.5px] font-semibold">{active.title}</p>
            <p className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
              {t("StudyAI Tutor", "Καθηγητής StudyAI")} · {active.subject}
            </p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Badge variant="warning" className="hidden sm:inline-flex">
              {t("Demo AI", "AI επίδειξης")}
            </Badge>
            <button
              type="button"
              onClick={resetThread}
              aria-label={t("Restart this conversation", "Επανεκκίνηση αυτής της συνομιλίας")}
              title={t("Restart conversation", "Επανεκκίνηση συνομιλίας")}
              className="grid size-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="w-full xl:hidden">
            <label htmlFor="thread-select" className="sr-only">
              {t("Choose conversation", "Διάλεξε συνομιλία")}
            </label>
            <Select
              id="thread-select"
              value={active.id}
              onChange={(event) => setActiveId(event.target.value)}
              className="h-9 text-[12px]"
            >
              {threads.map((thread) => (
                <option key={thread.id} value={thread.id}>
                  {thread.title}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div
          ref={scrollRef}
          role="log"
          aria-live="polite"
          aria-label={t("Conversation messages", "Μηνύματα συνομιλίας")}
          className="pretty-scrollbar flex-1 space-y-4 overflow-y-auto px-3.5 py-5 sm:px-6"
        >
          {active.messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex gap-2.5",
                message.role === "user" ? "justify-end" : "justify-start",
              )}
            >
              {message.role === "assistant" ? (
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#0A84FF] to-[#5E5CE6] text-white">
                  <Sparkles className="size-3.5" aria-hidden="true" />
                </span>
              ) : null}
              <div
                className={cn(
                  "max-w-[85%] rounded-2xl px-3.5 py-2.5 sm:max-w-[75%]",
                  message.role === "user"
                    ? "rounded-tr-md bg-primary text-primary-foreground"
                    : "rounded-tl-md border border-border bg-muted/50 text-foreground",
                )}
              >
                <FormattedMessage content={message.content} />
                <p
                  className={cn(
                    "mt-1.5 text-[9px]",
                    message.role === "user"
                      ? "text-primary-foreground/60"
                      : "text-muted-foreground",
                  )}
                >
                  {message.createdAt}
                </p>
              </div>
            </div>
          ))}

          {typing ? (
            <div
              className="flex items-center gap-2.5"
              aria-label={t("StudyAI is typing", "Το StudyAI πληκτρολογεί")}
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#0A84FF] to-[#5E5CE6] text-white">
                <Sparkles className="size-3.5" aria-hidden="true" />
              </span>
              <span className="flex items-center gap-1 rounded-2xl rounded-tl-md border border-border bg-muted/50 px-4 py-3">
                <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.2s]" />
                <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.1s]" />
                <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground" />
              </span>
            </div>
          ) : null}
        </div>

        <div className="border-t border-border p-3 sm:p-4">
          <div className="no-scrollbar mb-2.5 flex gap-1.5 overflow-x-auto">
            {suggestedQuestions.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => send(question)}
                disabled={typing}
                className="shrink-0 rounded-full border border-border bg-background px-3 py-1.5 text-[10.5px] font-medium text-muted-foreground transition-colors hover:border-primary/30 hover:bg-primary-soft hover:text-primary disabled:opacity-50"
              >
                {question}
              </button>
            ))}
          </div>

          {error ? (
            <p role="alert" className="mb-2 text-[11px] font-medium text-danger">
              {error}
            </p>
          ) : null}

          <form
            onSubmit={(event) => {
              event.preventDefault();
              send();
            }}
            className="flex items-end gap-2 rounded-2xl border border-input bg-background p-1.5 focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/10"
          >
            <label htmlFor="tutor-input" className="sr-only">
              {t("Message your AI tutor", "Στείλε μήνυμα στον καθηγητή AI")}
            </label>
            <textarea
              id="tutor-input"
              ref={inputRef}
              rows={1}
              maxLength={2000}
              value={input}
              onChange={(event) => {
                setInput(event.target.value);
                setError("");
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  send();
                }
              }}
              placeholder={t(
                "Ask anything — from algebra to essay structure…",
                "Ρώτησέ με ό,τι θέλεις — από άλγεβρα μέχρι δομή έκθεσης…",
              )}
              className="max-h-32 min-h-10 flex-1 resize-none bg-transparent px-2.5 py-2 text-[12.5px] leading-relaxed text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
            />
            <Button
              type="submit"
              size="sm"
              disabled={typing}
              aria-label={t("Send message", "Αποστολή μηνύματος")}
              className="mb-0.5 shrink-0"
            >
              <SendHorizontal className="size-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{t("Send", "Αποστολή")}</span>
            </Button>
          </form>
          <div className="mt-2 flex items-center justify-between gap-3 px-1">
            <p className="text-[9.5px] text-muted-foreground">
              {t(
                "Demo assistant · responses are pre-written samples, not AI-generated.",
                "Βοηθός επίδειξης · οι απαντήσεις είναι προεγγεγραμμένα δείγματα, όχι παραγόμενες από AI.",
              )}
            </p>
            <p className="hidden text-[9.5px] text-muted-foreground sm:block">
              {input.length}/2000
            </p>
          </div>
        </div>
      </section>

      <div className="xl:hidden">
        <ToolDemoNotice>
          {t(
            "This is a front-end demo. Replies are pre-written sample content and conversations reset when you refresh. ",
            "Αυτή είναι μια επίδειξη μόνο στο front-end. Οι απαντήσεις είναι προεγγεγραμμένο δείγμα περιεχομένου και οι συνομιλίες μηδενίζονται όταν ανανεώσεις. ",
          )}
          <Link href="/#free" className="font-semibold text-primary hover:underline">
            {t("Learn about access", "Μάθε για την πρόσβαση")}
          </Link>
        </ToolDemoNotice>
      </div>
    </div>
  );
}
