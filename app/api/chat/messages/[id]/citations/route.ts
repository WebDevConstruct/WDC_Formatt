// app/api/chat/messages/[id]/citations/route.ts
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const msg = await db.message.findFirst({ where: { id, conversation: { userId } }, select: { id: true } });
  if (!msg) return Response.json({ error: "not_found" }, { status: 404 });

  const rows = await db.responseProvenance.findMany({
    where: { messageId: id },
    orderBy: { createdAt: "asc" },
    select: {
      claim: true, authorityClass: true, verification: true,
      userVisibleLabel: true, supportingQuote: true,
      source: { select: { title: true, lectureTitle: true, weekNumber: true } },
    },
  });
  return Response.json({ rows });
}