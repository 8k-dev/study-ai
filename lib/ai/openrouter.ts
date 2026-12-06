const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

export function isAiConfigured() {
  return Boolean(process.env.OPENROUTER_API_KEY);
}

export async function chatCompletion(messages: { role: "system" | "user" | "assistant"; content: string }[], opts?: { temperature?: number; maxTokens?: number }) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) throw new Error("AI not configured");

  const model = process.env.OPENROUTER_MODEL || "openrouter/free";
  const res = await fetch(OPENROUTER_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      "HTTP-Referer": "http://localhost:3000",
      "X-Title": "StudyAI",
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: opts?.temperature ?? 0.4,
      max_tokens: opts?.maxTokens ?? 900,
    }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`AI request failed (${res.status}): ${text.slice(0, 200)}`);
  }

  const json = (await res.json()) as any;
  const message = json?.choices?.[0]?.message;
  let content = message?.content;
  if (Array.isArray(content)) {
    content = content.map((p: any) => (typeof p === "string" ? p : p?.text ?? "")).join("");
  }
  if (typeof content !== "string" || !content.trim()) {
    // Some reasoning models may return empty content when max_tokens is too low.
    throw new Error("Empty AI response");
  }
  return content.trim();
}
