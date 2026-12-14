import { db } from "@/lib/prisma";

export type Evidence = {
  tag: string; // "E1", "E2", ...
  sourceId: string;
  sourceTitle: string;
  authorityClass: string;
  chunkRef: string;
  text: string;
  score: number;
  scope: "authoritative" | "user";
};

type Chunk = { id: string; score: number; text: string; item: { key: string } };

const BASE = () =>
  `https://api.cloudflare.com/client/v4/accounts/${process.env.CF_ACCOUNT_ID}/ai-search/namespaces/default/instances/${process.env.CF_AI_SEARCH_INSTANCE}/search`;

async function searchFolder(query: string, folder: string): Promise<Chunk[]> {
    const upper = folder.replace(/\/$/, "0"); 
  const res = await fetch(BASE(), {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.CF_AI_SEARCH_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messages: [{ role: "user", content: query }],
      ai_search_options: {
        retrieval: {
          match_threshold: Number(process.env.RAG_MATCH_THRESHOLD ?? 0.5),
          max_num_results: 8,
          filters: { folder: { $gte: folder, $lt: upper} },
        },
      },
    }),
    signal: AbortSignal.timeout(8000),
  });
  console.log("Cloudflare State", res);
  if (!res.ok) throw new Error(`AI Search ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return data?.result?.chunks ?? data?.chunks ?? [];
}

export async function retrieveEvidence(o: {
  userId: string;
  courseCode?: string;
  query: string;
  sessionLabel ?: string
}): Promise<{ evidence: Evidence[]; state: "GROUNDED" | "USER_ONLY" | "NONE" }> {
  const query = o.query.slice(0, 1000);
  const authPrefix = o.courseCode ? `authoritative/${o.courseCode}/` : null;
  const userPrefix = `users/${o.userId}/`;

  const [authChunks, userChunks] = await Promise.all([
    authPrefix ?  searchFolder(query, authPrefix).catch((error) =>{ console.error(error); return [] })  : Promise.resolve([]),
searchFolder(query, userPrefix).catch((error) => {console.log(error); return [] }),
  ]);

  const keep = (chunks: Chunk[], prefix: string) =>
    chunks.filter((c) => typeof c.item?.key === "string" && c.item.key.startsWith(prefix));
  const a = authPrefix ? keep(authChunks, authPrefix) : [];
  const u = keep(userChunks, userPrefix);

  const keys = [...new Set([...a, ...u].map((c) => c.item.key))];
  if (!keys.length) return { evidence: [], state: "NONE" };

  const sources = await db.source.findMany({
    where: { r2Key: { in: keys }, reviewStatus: { notIn: ["REJECTED", "RETIRED"] } },
  });
  const byKey = new Map(sources.map((s) => [s.r2Key, s]));

  const unindexed = sources.filter((s) => !s.indexedAt).map((s) => s.id);
  if (unindexed.length) {
    db.source
      .updateMany({ where: { id: { in: unindexed } }, data: { indexedAt: new Date() } })
      .catch(() => {});
  }

  const evidence: Evidence[] = [];
  const push = (chunks: Chunk[], scope: "authoritative" | "user") => {
    for (const c of chunks) {
      const s = byKey.get(c.item.key);
      if (!s) continue; // unregistered file: never cite
      if (scope === "authoritative" && (s.reviewStatus !== "APPROVED" || s.ownerId !== null || s.courseCode !== o.courseCode)) continue;
      if (scope === "user" && s.ownerId !== o.userId) continue;
      if (evidence.length >= 8) return;
      evidence.push({
        tag: `E${evidence.length + 1}`,
        sourceId: s.id,
        sourceTitle: s.title,
        authorityClass: s.authorityClass,
        chunkRef: c.id,
        text: c.text.slice(0, 1500),
        score: c.score,
        scope,
      });
    }
  };
  push(a, "authoritative");
  push(u, "user");

  const state = evidence.some((e) => e.scope === "authoritative")
    ? "GROUNDED"
    : evidence.length
      ? "USER_ONLY"
      : "NONE";
  return { evidence, state };
}