
import { auth } from "@clerk/nextjs/server";
import { createHash } from "crypto";
import { db } from "@/lib/prisma";

export async function POST(req: Request) {
  const { userId } = await auth();
  const { accepted, version } = await req.json();
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "";
  await db.consentRecord.create({ data: {
    userId: userId || "", document: "COOKIES", version: String(version),
    accepted: Boolean(accepted),
    ipHash: createHash("sha256").update(ip).digest("hex"),
    userAgent: req.headers.get("user-agent") ?? undefined,
  }});
  return Response.json({ ok: true });
}