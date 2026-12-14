//This file carries ot three http request which are patch, get, and delete 
//which follows chronologically editing the title of the cinversation, getting the
//whole conversation from the database and deleting a conversation. 
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";

const MAX_MESSAGES = Number(process.env.CHAT_MAX_MESSAGES ?? 40);
type Ctx = { params: Promise<{ id: string }> };

export async function GET(_: Request, { params }: Ctx) {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;

  const conv = await db.conversation.findFirst({
    where: { id, userId },
    select: {
      id: true, title: true, courseCode: true,
      messages: {
        where: { status: "COMPLETED" },
        orderBy: { createdAt: "asc" },
        select: { id: true, role: true, 
        content: true, evidenceState: true, createdAt: true },
      },
    },
  });
  if (!conv) return Response.json({ error: "not_found" }, { status: 404 });
  return Response.json({ ...conv, remaining: Math.max(0, MAX_MESSAGES - conv.messages.length) });
}

export async function PATCH(request: Request, { params }: Ctx) {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const body = await request.json().catch(() => null);
  const title = typeof body?.title === "string" ? body.title.replace(/[\r\n<>]/g, " ").trim().slice(0, 80) : "";
  if (!title) return Response.json({ error: "bad_title" }, { status: 400 });

  const r = await db.conversation.updateMany({ where: { id, userId }, data: { title } });
  return r.count ? Response.json({ ok: true }) : Response.json({ error: "not_found" }, { status: 404 });
}

export async function DELETE(_: Request, { params }: Ctx) {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;

  const r = await db.conversation.deleteMany({ where: { id, userId } });
  return r.count ? Response.json({ ok: true }) : Response.json({ error: "not_found" }, { status: 404 });
}