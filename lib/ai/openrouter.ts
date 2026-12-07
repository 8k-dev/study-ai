const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

export function isAiConfigured() {
  return Boolean(process.env.OPENROUTER_API_KEY);
}

type Msg = { role: "system" | "user" | "assistant"; content: string };

async function callOpenRouter(apiKey: string, model: string, messages: Msg[], opts?: { temperature?: number; maxTokens?: number }, extra?: Record<string, unknown>) {
  const res = await fetch(OPENROUTER_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      "HTTP-Referer": "https://studyai-edu.vercel.app",
      "X-Title": "StudyAI",
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: opts?.temperature ?? 0.4,
      max_tokens: opts?.maxTokens ?? 900,
      ...(extra || {}),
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
  return typeof content === "string" ? content.trim() : "";
}

export async function chatCompletion(messages: Msg[], opts?: { temperature?: number; maxTokens?: number }) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) throw new Error("AI not configured");

  const model = process.env.OPENROUTER_MODEL || "openrouter/free";

  // First attempt.
  let content = await callOpenRouter(apiKey, model, messages, opts);

  // Retry once if model returned empty content (can happen with reasoning-only responses).
  if (!content) {
    content = await callOpenRouter(apiKey, model, messages, { ...opts, maxTokens: Math.max(opts?.maxTokens ?? 900, 900) }, { reasoning: { exclude: true } });
  }

  // Final fallback to a stable free model if router gave an empty response.
  if (!content && model === "openrouter/free") {
    content = await callOpenRouter(apiKey, "particle-ai/particle-1:free", messages, opts);
  }

  if (!content) throw new Error("Empty AI response");
  return content;
}
