// app/api/quick-assessment/route.ts  (keep your existing path)
import "dotenv/config"
import { auth } from "@clerk/nextjs/server";
import { streamText } from "ai";
import type { GatewayProviderOptions } from "@ai-sdk/gateway";
import { db } from "@/lib/prisma";
import { buildLetterSystemPrompt, buildDocumentSystemPrompt } from "@/lib/ai/prompt/quick-assessment";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const TRACKS = ["letter", "essay", "assignment", "research-padi"] as const;
type Track = (typeof TRACKS)[number];


const LETTER_MODEL = process.env.QUICK_LETTER_MODEL!;
const DOC_MODEL =   process.env._QUICK_DOC_MODEL!;

const json = (body: unknown, status = 200) => Response.json(body, { status });
const block = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";
const line = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\r\n]+/g, " ").trim().slice(0, max) : "";

export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) return json({ error: "Unauthorized" }, 401);

  let body: any;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }

  const track: Track = TRACKS.includes(body?.track) ? body.track : "essay";
  const prompt = block(body?.prompt, 8000);
  const intent = block(body?.intent, 4000);
  const wordCount = Math.min(5000, Math.max(0, Math.floor(Number(body?.wordCount) || 0)));
  if (!prompt) return json({ error: "Prompt content cannot be empty" }, 400);

  const isLetter = track === "letter";
  const senderName = line(body?.TrackInfo?.senderName, 120) || "Unknown";
  const receiverName = line(body?.TrackInfo?.receiverName, 120) || "Unknown";
  const receiverPosition = line(body?.receiverPosition, 120);
  const receiverOrganization = line(body?.receiverOrganization, 160);
  const salutation = line(body?.salutation, 120);
  const topic = line(body?.topic, 200);

  // ---- Access gates ----
  const user = await db.user.findUnique({
    where: { clerkId: userId },
    select: { planTier: true, createdAt: true, guardianRequired: true },
  });
  if (!user) return json({ error: "profile_incomplete", redirect: "/onboarding" }, 403);

  if (user.guardianRequired) {
    const g = await db.guardianConsent.findUnique({
      where: { userId },
      select: { status: true },
    });
    if (g?.status !== "GRANTED") return json({ error: "guardian_pending" }, 403);
  }

  const isFree = true;
  // if (isFree) {
  //   const ageDays = (Date.now() - (user.createdAt?.getTime() ?? Date.now())) / 86_400_000;
  //   if (ageDays > TRIAL_DAYS) return json({ error: "trial_expired" }, 403);
  // }

  // Atomic reservation: two parallel requests cannot both pass the limit.
  if (isFree) {
    const reserved = await db.user.updateMany({
      where: { clerkId: userId,  },
      data: { generationsUsed: { increment: 1 } },
    });
    if (reserved.count === 0) return json({ error: "limit_reached" }, 403);
  } else {
    await db.user.update({
      where: { clerkId: userId },
      data: { generationsUsed: { increment: 1 } },
    });
  }

  let refunded = false;
  const refund = async () => {
    if (refunded) return;
    refunded = true;
    await db.user
      .update({ where: { clerkId: userId }, data: { generationsUsed: { decrement: 1 } } })
      .catch((e) => console.error("Refund failed:", e));
  };

  // ---- Prompts: user text goes in the user message, never in the system role ----
  const system = isLetter
    ? buildLetterSystemPrompt({
        senderName, receiverName, receiverPosition,
        receiverOrganization, salutation, topic, intent
      })
    : buildDocumentSystemPrompt({ wordCount, intent, prompt });

  const userMessage = isLetter
    ? `<sender>${senderName}</sender>\n<receiver>${receiverName}</receiver>\n<context>${prompt}</context>\n<intent>${intent || "(none specified)"}</intent>`
    : `<input>${prompt}</input>\n<context>${intent || "(none specified)"}</context>\n<wordCount>${wordCount || "unspecified"}</wordCount>`;

  try {
    const result = streamText({
      model: isLetter ? LETTER_MODEL : DOC_MODEL,
      system,
      messages: [{ role: "user", content: userMessage }],
      abortSignal: request.signal,
      providerOptions: {
        gateway: { caching: "auto" } satisfies GatewayProviderOptions,
      },
      onFinish: async ({ text }) => {
        try {
          await db.generation.create({
            data: {
              studentId: userId,
              title: topic || undefined,
              prompt,
              intent,
              formatting: { track, wordCount,
                 salutation, receiverPosition, receiverOrganization },
              generatedContent: text,
              status: "COMPLETED",
            },
          });
        } catch (e) {
          console.error("Generation save failed:", e);
        }
      },
      onError: async ({ error }) => {
        console.error("Quick assessment stream error:", error);
        await refund();
      },
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("Quick assessment failure:", error);
    await refund();
    return json({ error: "Generation failed. Please try again." }, 500);
  }
}


