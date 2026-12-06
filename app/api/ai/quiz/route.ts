import { NextResponse, type NextRequest } from "next/server";
import { chatCompletion, isAiConfigured } from "@/lib/ai/openrouter";

export async function POST(req: NextRequest) {
  if (!isAiConfigured()) return NextResponse.json({ error: "AI not configured" }, { status: 503 });
  const body = await req.json().catch(() => ({} as any));
  const topic = String(body.topic || "").slice(0, 200);
  const subject = String(body.subject || "General");
  const count = Math.min(10, Math.max(3, Number(body.count) || 5));
  const lang = body.lang === "en" ? "en" : "el";
  if (!topic.trim()) return NextResponse.json({ error: "Missing topic" }, { status: 400 });

  const system = lang === "el"
    ? "Είσαι το StudyAI. Δημιούργησε κουίζ πολλαπλής επιλογής. Απάντησε ΜΟΝΟ με έγκυρο JSON (χωρίς markdown) σε μορφή: {\"questions\":[{\"question\":\"...\",\"options\":[\"A\",\"B\",\"C\",\"D\"],\"correctIndex\":0,\"explanation\":\"...\"}] }"
    : "You are StudyAI. Create a multiple-choice quiz. Reply ONLY with valid JSON (no markdown) in this shape: {\"questions\":[{\"question\":\"...\",\"options\":[\"A\",\"B\",\"C\",\"D\"],\"correctIndex\":0,\"explanation\":\"...\"}] }";

  try {
    const content = await chatCompletion([
      { role: "system", content: system },
      { role: "user", content: (lang === "el"
        ? `Μάθημα: ${subject}. Θέμα: ${topic}. Φτιάξε ${count} ερωτήσεις.`
        : `Subject: ${subject}. Topic: ${topic}. Create ${count} questions.`) },
    ], { temperature: 0.4, maxTokens: 1400 });

    const fence = String.fromCharCode(96, 96, 96);
    const cleaned = content
      .replace(new RegExp("^" + fence + "json\\s*", "i"), "")
      .replace(new RegExp("^" + fence + "\\s*", "i"), "")
      .replace(new RegExp(fence + "$", "i"), "")
      .trim();
    const parsed = JSON.parse(cleaned);
    return NextResponse.json(parsed);
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "AI error" }, { status: 500 });
  }
}
