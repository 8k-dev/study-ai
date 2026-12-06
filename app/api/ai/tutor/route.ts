import { NextResponse, type NextRequest } from "next/server";
import { chatCompletion, isAiConfigured } from "@/lib/ai/openrouter";

export async function POST(req: NextRequest) {
  if (!isAiConfigured()) return NextResponse.json({ error: "AI not configured" }, { status: 503 });
  const body = await req.json().catch(() => ({} as any));
  const messages = Array.isArray(body.messages) ? body.messages : [];
  const lang = body.lang === "en" ? "en" : "el";

  const system = lang === "el"
    ? "Είσαι το StudyAI, ένας υπομονετικός και ξεκάθαρος δάσκαλος για μαθητές. Απάντησε πάντα στην πραγματική ερώτηση του μαθητή. Εξήγησε βήμα-βήμα με απλά ελληνικά. Μην δίνεις απλώς την τελική απάντηση για αντιγραφή· καθοδήγησε τον μαθητή να καταλάβει. Αν η ερώτηση δεν είναι ξεκάθαρη, ζήτησε ευγενικά μια διευκρίνιση. Χρησιμοποίησε σύντομες παραγράφους και παραδείγματα όταν βοηθά."
    : "You are StudyAI, a patient and clear tutor for students. Always answer the student's actual question. Explain step by step in simple English. Do not just give a copyable final answer; guide the student to understand. If the question is unclear, ask a brief clarifying question. Use short paragraphs and examples when helpful.";

  try {
    const content = await chatCompletion([
      { role: "system", content: system },
      ...messages.filter((m: any) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string").slice(-12),
    ], { temperature: 0.4, maxTokens: 900 });
    return NextResponse.json({ content });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "AI error" }, { status: 500 });
  }
}
