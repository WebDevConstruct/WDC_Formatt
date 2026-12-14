import { db } from "@/lib/prisma";

const PRICES: Record<string, [number, number]> = {
  "claude-sonnet-4.6": [3, 15],
  "perplexity/sonar": [1, 1],
};
const FALLBACK: [number, number] = [5, 25];

export function estimateCost(model: string, inTok: number, outTok: number) {
  const [i, o] = PRICES[model] ?? FALLBACK;
  return Number(((inTok * i + outTok * o) / 1_000_000).toFixed(6));
}

export async function budgetStatus() {
  const now = new Date();
  const since = process.env.CREDIT_WINDOW_START
    ? new Date(process.env.CREDIT_WINDOW_START)
    : new Date(now.getFullYear(), now.getMonth(), 1);
  const [g, m] = await Promise.all([
    db.generation.aggregate({ _sum: { costUsd: true }, where: { createdAt: { gte: since } } }),
    db.message.aggregate({ _sum: { costUsd: true }, where: { createdAt: { gte: since } } }),
  ]);
  const spent = Number(g._sum.costUsd ?? 0) + Number(m._sum.costUsd ?? 0);
  const cap = Number(process.env.MONTHLY_BUDGET_USD ?? 4.5);
  return { ok: spent < cap, spent, cap };
}