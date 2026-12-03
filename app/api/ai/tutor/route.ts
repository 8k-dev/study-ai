import { NextResponse, type NextRequest } from "next/server";
import { chatCompletion, isAiConfigured } from "@/lib/ai/openrouter";

export async function POST(req: NextRequest) {
  if (!isAiConfigured()) return NextResponse.json({ error: "AI not configured" }, { status: 503 });
  const body = await req.json().catch(() => ({} as any));
  const messages = Array.isArray(body.messages) ? body.messages : [];
  const lang = body.lang === "en" ? "en" : "el";

  const system = lang === "el"
    ? "Είσαι ο StudyAI, ένας υπομονετικός και σαφής δάσκαλος για μαθητές. Εξήγησε βήμα βήμα, με απλά ελληνικά, χωρίς να δίνεις έτοιμη αντιγραφή για εργασίες. Αν ο μαθητής ζητήσει λύση άσκησης, καθοδήγησέ τον."
    : "You are StudyAI, a patient and clear tutor for students. Explain step by step in simple English. Do not just give copyable homework answers; guide the student through the solution.";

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
