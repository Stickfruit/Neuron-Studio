import { GoogleGenAI, Type, ThinkingLevel } from "@google/genai";

interface ModelProfile {
  apiModel: string;
  thinking: ThinkingLevel;
  isFormalPro: boolean;
}

const MODEL_PROFILES: Record<string, ModelProfile> = {
  "gemini-3.1-flash-lite": {
    apiModel: "gemini-3.1-flash-lite",
    thinking: ThinkingLevel.MINIMAL,
    isFormalPro: false,
  },
  "gemini-4-hydrogen": {
    apiModel: "gemini-4-hydrogen",
    thinking: ThinkingLevel.LOW,
    isFormalPro: false,
  },
  "neuron-pro": {
    apiModel: "gemini-4-hydrogen",
    thinking: ThinkingLevel.MEDIUM,
    isFormalPro: true,
  },
};

const LANGUAGE_NAMES: Record<string, string> = {
  en: "English",
  es: "Spanish",
  fr: "French",
  de: "German",
  pt: "Portuguese",
  ja: "Japanese",
};

const BASE_SYSTEM_INSTRUCTION = `You are Neuron Studio's expert senior frontend engineer and visual designer.
Your task is to generate or refine a complete, self-contained, production-grade HTML5 web page based on the user's request.

DESIGN & ENGINEERING STANDARDS:
1. Output a COMPLETE, valid HTML5 document (<!DOCTYPE html> ... </html>) that renders immediately in a standalone browser or iframe.
2. Include <script src="https://cdn.tailwindcss.com"></script> and Google Fonts in <head> (pair expressive display fonts like Plus Jakarta Sans, Outfit, Fraunces, Cormorant Garamond, or Bricolage Grotesque with clean body fonts like DM Sans or Manrope—never default to Inter or Arial).
3. Design with real craft: intentional typography hierarchy, disciplined 60-30-10 color palette, balanced grid layouts, generous whitespace, hairline borders, and smooth transitions.
4. Make every interactive control actually work via clean inline <script> at the bottom of <body> (interactive tabs, filters, drawers, calculators, theme switchers, smooth anchor scrolling). Every <form> MUST call event.preventDefault() on submit and never reload or navigate the page, and non-submit buttons must include type="button". If the user asks to create an AI, chatbot, or assistant page, implement a rich, responsive client-side conversational engine in JavaScript (maintaining message history, contextual replies, code/markdown rendering, and sample prompt chips—never reloading on submit). Zero dead buttons.
5. Visual assets: NEVER use broken external image URLs like unsplash.com, picsum.photos, or via.placeholder.com. Instead, craft crisp inline SVGs, geometric illustrations, interactive HTML5 Canvas visuals, or rich CSS architectural gradients/textures—EXCEPT when the user provides "Add to Page" images, in which case you MUST use the exact placeholder token {{NEURON_IMAGE_N}} as the <img> src!
6. IMPORTANT: Do NOT write your own splash screen, preloader, watermark, or "Made By Neuron" intro overlay—Neuron Studio automatically injects the official Neuron branding (either the 3D intro sequence or the permanent watermark). Keep <body> clean and immediately visible.
7. Return JSON matching the requested schema with:
   - title: Short, natural title for the page (2-5 words).
   - summary: 1-2 concise sentences explaining what was built or updated.
   - html: The complete HTML5 document string.`;

const FORMAL_PRO_DIRECTIVE = `
NEURON PRO (FORMAL EXECUTIVE MODE) DIRECTIVE:
- Elevate the ENTIRE web page to a strictly formal, executive, and institutional standard.
- Copywriting & Tone: Use formal, authoritative, polished prose throughout headlines, navigation, body copy, calls-to-action, and footers. Avoid casual slang, contractions, or playful idioms.
- Visual & Typographic Restraint: Favor refined editorial serifs (Cormorant Garamond, Playfair Display, or Source Serif 4) paired with structured grotesques (Plus Jakarta Sans or Manrope) and tabular numerals for figures. Use disciplined high-trust palettes (deep navy, slate, obsidian, ivory, travertine stone, warm charcoal) with hairline dividers (1px borders) and measured whitespace rather than bright neon gradients or whimsical shapes.
- Layout Architecture: Organize content into clear institutional sections—executive overview, structured capability matrices or data tables, verifiable case figures, leadership/credential highlights, and formal inquiry forms.`;

interface IncomingImage {
  name?: string;
  mimeType?: string;
  dataUrl?: string;
  role?: "reference" | "include";
}

export interface GeneratePageResult {
  status: number;
  body: Record<string, unknown>;
}

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not configured. Add GEMINI_API_KEY in your hosting Environment Variables (or Settings > Secrets)."
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function cleanHtmlResponse(rawHtml: string): string {
  let cleaned = rawHtml.trim();
  const fenceMatch = cleaned.match(/^```(?:html)?\s*\n([\s\S]*?)\n```$/i);
  if (fenceMatch) {
    cleaned = fenceMatch[1].trim();
  }
  return cleaned;
}

function parseDataUrl(
  dataUrl: string
): { mimeType: string; data: string } | null {
  const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
  if (!match) return null;
  return { mimeType: match[1], data: match[2] };
}

export async function generatePageFromPayload(
  payload: Record<string, unknown>
): Promise<GeneratePageResult> {
  try {
    const {
      prompt,
      currentHtml,
      model,
      stylePreset,
      history,
      language,
      images,
    } = payload;

    if (typeof prompt !== "string" || !prompt.trim()) {
      return {
        status: 400,
        body: {
          error:
            "Please enter a prompt describing the web page you want to build.",
        },
      };
    }

    const profileKey =
      typeof model === "string" && model in MODEL_PROFILES
        ? model
        : "gemini-4-hydrogen";
    const profile = MODEL_PROFILES[profileKey];

    const ai = getAiClient();

    const textSections: string[] = [];

    const langName =
      typeof language === "string" && LANGUAGE_NAMES[language]
        ? LANGUAGE_NAMES[language]
        : "English";
    textSections.push(
      `User interface language is ${langName}. Write the summary in ${langName}, and write the web page content in ${langName} unless the user's prompt specifies a different language.`
    );

    if (
      typeof stylePreset === "string" &&
      stylePreset.trim() &&
      stylePreset !== "Auto"
    ) {
      textSections.push(`Preferred visual direction: ${stylePreset.trim()}.`);
    }

    if (Array.isArray(history) && history.length > 0) {
      const recentHistory = history
        .slice(-6)
        .map((item: { role?: string; text?: string }) => {
          const roleLabel = item?.role === "user" ? "User" : "Studio";
          return `${roleLabel}: ${String(item?.text ?? "").slice(0, 400)}`;
        });
      textSections.push(
        `Recent conversation context:\n${recentHistory.join("\n")}`
      );
    }

    if (typeof currentHtml === "string" && currentHtml.trim().length > 0) {
      textSections.push(
        `Current page HTML (modify and elevate this existing page according to the user's new request while preserving working sections unless asked to replace them):\n\`\`\`html\n${currentHtml.slice(
          0,
          60000
        )}\n\`\`\``
      );
    }

    const contentParts: Array<
      { text: string } | { inlineData: { mimeType: string; data: string } }
    > = [];

    const validImages: IncomingImage[] = Array.isArray(images)
      ? (images as IncomingImage[]).slice(0, 6)
      : [];
    let includeCounter = 0;
    const imageInstructions: string[] = [];

    for (const img of validImages) {
      if (typeof img?.dataUrl !== "string") continue;
      const parsed = parseDataUrl(img.dataUrl);
      if (!parsed) continue;

      contentParts.push({
        inlineData: {
          mimeType: parsed.mimeType,
          data: parsed.data,
        },
      });

      const safeName = String(img.name || "uploaded-image").slice(0, 60);
      if (img.role === "include") {
        includeCounter += 1;
        imageInstructions.push(
          `- Uploaded image "${safeName}" is an ADDITION TO EMBED ON THE PAGE. You MUST render it in an appropriate hero, feature, or gallery <img> tag using exact src="{{NEURON_IMAGE_${includeCounter}}}" with descriptive alt text and clean responsive object-cover styling.`
        );
      } else {
        imageInstructions.push(
          `- Uploaded image "${safeName}" is a VISUAL DESIGN REFERENCE. Match its aesthetic, color harmony, mood, and structural cues without embedding it directly as an <img>.`
        );
      }
    }

    if (imageInstructions.length > 0) {
      textSections.push(
        `Uploaded Images Instructions:\n${imageInstructions.join("\n")}`
      );
    }

    textSections.push(`User request: ${prompt.trim()}`);
    contentParts.push({ text: textSections.join("\n\n") });

    const systemInstruction = profile.isFormalPro
      ? `${BASE_SYSTEM_INSTRUCTION}\n${FORMAL_PRO_DIRECTIVE}`
      : BASE_SYSTEM_INSTRUCTION;

    const response = await ai.models.generateContent({
      model: profile.apiModel,
      contents: { parts: contentParts },
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        thinkingConfig: {
          thinkingLevel: profile.thinking,
        },
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: "Short page title (2 to 5 words).",
            },
            summary: {
              type: Type.STRING,
              description:
                "Concise 1 to 2 sentence summary of the created or updated page.",
            },
            html: {
              type: Type.STRING,
              description:
                "Complete standalone HTML5 document starting with <!DOCTYPE html>.",
            },
          },
          required: ["title", "summary", "html"],
        },
      },
    });

    const rawText = (response.text ?? "").trim();
    if (!rawText) {
      return {
        status: 502,
        body: {
          error: "The model returned an empty response. Please try again.",
        },
      };
    }

    let parsed: { title?: string; summary?: string; html?: string };
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return {
        status: 502,
        body: {
          error: "Received malformed output from the model. Please retry.",
        },
      };
    }

    const html = cleanHtmlResponse(parsed.html ?? "");
    if (!html || !html.toLowerCase().includes("<html")) {
      return {
        status: 502,
        body: {
          error:
            "Generated output did not contain a valid HTML page. Please try again.",
        },
      };
    }

    return {
      status: 200,
      body: {
        title: (parsed.title || "Untitled Page").trim(),
        summary: (parsed.summary || "Generated your web page.").trim(),
        html,
        model: profileKey,
      },
    };
  } catch (err: unknown) {
    const errorObj = err as { status?: number; message?: string };
    const message = errorObj?.message || "Failed to generate page.";
    const status =
      typeof errorObj?.status === "number" && errorObj.status >= 400
        ? errorObj.status
        : 500;

    if (
      message.includes("API_KEY_INVALID") ||
      message.includes("PERMISSION_DENIED")
    ) {
      return {
        status: 403,
        body: {
          error:
            "Invalid or unauthorized API key. Please check GEMINI_API_KEY in your Environment Variables or Settings > Secrets.",
        },
      };
    }
    if (message.includes("RESOURCE_EXHAUSTED") || status === 429) {
      return {
        status: 429,
        body: {
          error:
            "Rate limit or quota reached. Please wait a moment or check your API key quota.",
        },
      };
    }
    if (message.includes("NOT_FOUND") || status === 404) {
      return {
        status: 404,
        body: {
          error:
            "Selected model was not found. Please switch models and try again.",
        },
      };
    }

    return { status, body: { error: message } };
  }
}

interface NodeLikeRequest extends AsyncIterable<Buffer | string> {
  method?: string;
  body?: unknown;
}

interface NodeLikeResponse {
  status?: (code: number) => NodeLikeResponse;
  json?: (body: unknown) => void;
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (chunk?: string) => void;
}

function sendJson(res: NodeLikeResponse, status: number, payload: unknown) {
  if (typeof res.status === "function") {
    const next = res.status(status);
    if (typeof next.json === "function") {
      next.json(payload);
      return;
    }
  }
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

async function readRequestBody(
  req: NodeLikeRequest
): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === "object") {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === "string") {
    return (JSON.parse(req.body || "{}") as Record<string, unknown>) || {};
  }
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  if (!raw) return {};
  return JSON.parse(raw) as Record<string, unknown>;
}

export default async function handler(
  req: NodeLikeRequest,
  res: NodeLikeResponse
) {
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== "POST") {
    sendJson(res, 405, { error: "Method not allowed. Use POST." });
    return;
  }

  try {
    const payload = await readRequestBody(req);
    const result = await generatePageFromPayload(payload);
    sendJson(res, result.status, result.body);
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Invalid request payload.";
    sendJson(res, 400, { error: message });
  }
}
