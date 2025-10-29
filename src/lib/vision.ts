export type CaloriePred = { food: string; portion?: string; calories: number };

function toNumber(x: any, fallback = 0) {
  const n = Number(x);
  return Number.isFinite(n) ? n : fallback;
}

export async function predictCaloriesFromImage(base64: string, mime: string): Promise<CaloriePred> {
  const key = import.meta.env.VITE_GEMINI_API_KEY as string;
  if (!key) throw new Error("Missing VITE_GEMINI_API_KEY");

  const API_VER = (import.meta.env.VITE_GEMINI_API_VERSION as string) || "v1beta";

  
  let MODEL = (import.meta.env.VITE_GEMINI_MODEL as string) || "gemini-2.5-flash";
  MODEL = MODEL.replace(/^models\//, "");

  const url = `https://generativelanguage.googleapis.com/${API_VER}/models/${MODEL}:generateContent?key=${key}`;

  const prompt =
`From this meal photo, identify the MAIN food and an approximate human-friendly portion.
Then estimate TOTAL calories for what you see.
Return ONLY compact JSON like: {"food":"string","portion":"string","calories":123}`;

  const body: any = {
    contents: [{
      role: "user",
      parts: [
        { text: prompt },
        { inline_data: { mime_type: mime, data: base64 } }
      ]
    }],
    generationConfig: { temperature: 0.2 }
  };

  if (API_VER === "v1beta") {
    body.generationConfig.response_mime_type = "application/json";
  }

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });

  const raw = await res.text();
  console.log("Gemini call:", { API_VER, MODEL, status: res.status, preview: raw.slice(0, 200) });

  if (!res.ok) {
    let msg = raw;
    try { msg = JSON.parse(raw)?.error?.message ?? raw; } catch {}
    throw new Error(msg || `Gemini API error ${res.status}`);
  }

 
  let parsed: any;
  try {
    const j = JSON.parse(raw); 
    const text = j?.candidates?.[0]?.content?.parts?.[0]?.text ?? raw;
    try { parsed = JSON.parse(text); }
    catch { parsed = JSON.parse((text.match(/\{[\s\S]*\}/)?.[0] ?? "{}")); }
  } catch {
    parsed = JSON.parse((raw.match(/\{[\s\S]*\}/)?.[0] ?? "{}"));
  }

  return {
    food: String(parsed.food || "").trim(),
    portion: parsed.portion ? String(parsed.portion) : undefined,
    calories: toNumber(parsed.calories, 0)
  };
}
