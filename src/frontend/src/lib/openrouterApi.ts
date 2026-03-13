// OpenRouter API integration for SmartColor Studio
const OPENROUTER_API_KEY =
  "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";
const OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1";
const MODEL = "google/gemini-2.0-flash-001";

export interface PageMetadata {
  title: string;
  story: string;
  instruction: string;
  colors: Array<{ name: string; hex: string }>;
  referenceLabel: string;
}

export interface GenerateBookPagesRequest {
  theme: string;
  ageLabel: string;
  subjects: string[];
  seriesLabel: string;
}

/** Generate unique metadata for every page in one API round-trip */
export async function generateAllPageMetadata(
  req: GenerateBookPagesRequest,
): Promise<PageMetadata[]> {
  const { theme, ageLabel, subjects, seriesLabel } = req;

  const prompt = `You are a professional children's book editor creating a "${theme}" coloring book for ${ageLabel} children (series: "${seriesLabel}").

For each subject below, generate a JSON object with:
- "title": Creative page title like "Hero's Magical Adventure" (unique per subject, use the subject's name/first word)
- "story": 2-3 sentence engaging story about the subject (age-appropriate, vivid, imaginative)
- "instruction": Short encouraging instruction for coloring this page (age-appropriate)
- "colors": Array of exactly 5 objects, each with "name" (e.g. "Sky Blue") and "hex" (e.g. "#87CEEB") — theme-appropriate colors
- "referenceLabel": Short 1-3 word label for the reference image panel

Subjects (in order):
${subjects.map((s, i) => `${i + 1}. ${s}`).join("\n")}

Return ONLY a valid JSON array of ${subjects.length} objects, one per subject, in the same order. No markdown, no explanation. Example format:
[{"title":"...","story":"...","instruction":"...","colors":[{"name":"...","hex":"..."}],"referenceLabel":"..."}]`;

  try {
    const res = await fetch(`${OPENROUTER_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": window.location.origin,
        "X-Title": "SmartColor Studio",
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: "user", content: prompt }],
        temperature: 0.85,
        max_tokens: 6000,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.warn("OpenRouter error:", errText);
      return [];
    }

    const data = await res.json();
    const raw: string = data?.choices?.[0]?.message?.content ?? "";

    let parsed: PageMetadata[] = [];
    try {
      const attempt = JSON.parse(raw);
      if (Array.isArray(attempt)) {
        parsed = attempt;
      } else {
        const firstArray = Object.values(attempt).find((v) =>
          Array.isArray(v),
        ) as PageMetadata[] | undefined;
        if (firstArray) parsed = firstArray;
      }
    } catch {
      const match = raw.match(/\[[\s\S]*\]/);
      if (match) {
        try {
          parsed = JSON.parse(match[0]);
        } catch {
          /* ignore */
        }
      }
    }
    return parsed;
  } catch (err) {
    console.warn("OpenRouter fetch failed:", err);
    return [];
  }
}

/** Generate images for coloring page subjects using DALL-E 3 via OpenRouter */
export async function generatePageImages(
  subjects: string[],
  theme: string,
): Promise<string[]> {
  const results = await Promise.allSettled(
    subjects.map(async (subject) => {
      try {
        const res = await fetch(`${OPENROUTER_BASE_URL}/images/generations`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${OPENROUTER_API_KEY}`,
            "Content-Type": "application/json",
            "HTTP-Referer": window.location.origin,
            "X-Title": "SmartColor Studio",
          },
          body: JSON.stringify({
            model: "openai/dall-e-3",
            prompt: `Colorful children's illustration of ${subject}, ${theme} theme, vibrant colors, cute and friendly, children's book style, clean white background, high quality`,
            n: 1,
            size: "1024x1024",
          }),
        });
        if (!res.ok) return "";
        const data = await res.json();
        return (data?.data?.[0]?.url as string) ?? "";
      } catch {
        return "";
      }
    }),
  );

  return results.map((r) => (r.status === "fulfilled" ? r.value : ""));
}
