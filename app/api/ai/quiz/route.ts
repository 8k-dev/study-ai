import { NextResponse, type NextRequest } from "next/server";
import { chatCompletion, isAiConfigured } from "@/lib/ai/openrouter";

export async function POST(req: NextRequest) {
  if (!isAiConfigured()) return NextResponse.json({ error: "AI not configured" }, { status: 503 });
  const body = await req.json().catch(() => ({} as any));
  const { subject, grade, difficulty, count, lang: rawLang, topic } = body || {};
  const lang = rawLang === "en" ? "en" : "el";
  const n = Math.min(10, Math.max(3, Number(count) || 5));

  const system = "You generate quiz questions. Return ONLY valid JSON, no markdown.";
  const focus = topic ? (lang === "el" ? `, ???? ???????? "${topic}"` : `, focus topic "${topic}"`) : "";
  const user = lang === "el"
    ? `??????????? ${n} ????????? ????????? ???????? ??? ???????? ??? ?????? "${subject || "??????"}", ???? "${grade || "-"}", ???????? "${difficulty || "Medium"}"${focus}.\n????? JSON:\n{"questions":[{"prompt":"...","options":["A","B","C","D"],"correctIndex":0,"explanation":"..."}]}\ncorrectIndex 0-based.`
    : `Create ${n} multiple choice questions in English for subject "${subject || "General"}", grade "${grade || "-"}", difficulty "${difficulty || "Medium"}"${focus}.\nJSON format:\n{"questions":[{"prompt":"...","options":["A","B","C","D"],"correctIndex":0,"explanation":"..."}]}\ncorrectIndex 0-based.`;

  try {
    const content = await chatCompletion([{ role: "system", content: system }, { role: "user", content: user }], { temperature: 0.5, maxTokens: 1600 });
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    const parsed = JSON.parse(jsonMatch ? jsonMatch[0] : content);
    const questions = Array.isArray(parsed.questions) ? parsed.questions : [];
    return NextResponse.json({ questions });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "AI error" }, { status: 500 });
  }
}
