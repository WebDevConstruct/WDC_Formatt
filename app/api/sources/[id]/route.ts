// app/api/sources/[id]/route.ts  (delete one of the user's own sources)
import { auth } from "@clerk/nextjs/server";
import { DeleteObjectCommand } from "@aws-sdk/client-s3";
import { db } from "@/lib/prisma";
import { r2, BUCKET, triggerSync } from "@/lib/storage/r2";

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;

  const source = await db.source.findFirst({ where: { id, ownerId: userId } });
  if (!source) return Response.json({ error: "not_found" }, { status: 404 });

  await r2.send(new DeleteObjectCommand({ Bucket: BUCKET, Key: source.r2Key })).catch(() => {});
  await db.source.delete({ where: { id } });
  await triggerSync();
  return Response.json({ ok: true });
}