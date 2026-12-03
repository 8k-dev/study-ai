import { NextResponse, type NextRequest } from "next/server";
import { chatCompletion, isAiConfigured } from "@/lib/ai/openrouter";

export async function POST(req: NextRequest) {
  if (!isAiConfigured()) return NextResponse.json({ error: "AI not configured" }, { status: 503 });
  const body = await req.json().catch(() => ({} as any));
  const { text, lang: rawLang, length, format, includeTerms } = body || {};
  const lang = rawLang === "en" ? "en" : "el";
  if (typeof text !== "string" || !text.trim()) {
    return NextResponse.json({ error: "Missing text" }, { status: 400 });
  }

  const fmt = String(format || "Bullet points");
  const len = String(length || "Medium");
  const terms = includeTerms ? (lang === "el" ? "???????????? ??? ???????? ?????/??????-???????." : "Include key terms/keywords.") : (lang === "el" ? "????? ???????? ????." : "No glossary.");
  const system = lang === "el"
    ? `????? ?????? ???????. ?????? ?? ????? ??? ????????. ?????: ${len}. ?????: ${fmt}. ${terms} ?? ????? ????? ??? ?????????.`
    : `You are a study assistant. Summarize the material in English. Length: ${len}. Format: ${fmt}. ${terms} Be clear and student-friendly.`;

  try {
    const content = await chatCompletion([{ role: "system", content: system }, { role: "user", content: text.slice(0, 8000) }], { temperature: 0.3, maxTokens: 900 });
    return NextResponse.json({ content });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "AI error" }, { status: 500 });
  }
}
