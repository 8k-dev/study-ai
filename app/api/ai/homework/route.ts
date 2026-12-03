import { NextResponse, type NextRequest } from "next/server";
import { chatCompletion, isAiConfigured } from "@/lib/ai/openrouter";

export async function POST(req: NextRequest) {
  if (!isAiConfigured()) return NextResponse.json({ error: "AI not configured" }, { status: 503 });
  const body = await req.json().catch(() => ({} as any));
  const { question, subject, grade, lang: rawLang } = body || {};
  const lang = rawLang === "en" ? "en" : "el";
  if (typeof question !== "string" || !question.trim()) {
    return NextResponse.json({ error: "Missing question" }, { status: 400 });
  }

  const system = lang === "el"
    ? "Είσαι βοηθός εργασιών. Δώσε καθοδηγημένη εξήγηση βήμα-βήμα, έλεγξε κατανόηση, και μην δίνεις απλώς τελική απάντηση χωρίς εξήγηση. Γράψε καθαρά στα ελληνικά."
    : "You are a homework helper. Give guided step-by-step explanation, check understanding, and do not just drop a final answer without explanation.";

  const user = lang === "el"
    ? `Μάθημα: ${subject || "-"}\nΤάξη: ${grade || "-"}\nΕρώτηση/άσκηση:\n${question}`
    : `Subject: ${subject || "-"}\nGrade: ${grade || "-"}\nQuestion/problem:\n${question}`;

  try {
    const content = await chatCompletion([{ role: "system", content: system }, { role: "user", content: user }], { temperature: 0.3, maxTokens: 1000 });
    return NextResponse.json({ content });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "AI error" }, { status: 500 });
  }
}
