// app/api/sources/confirm/route.ts
import { auth } from "@clerk/nextjs/server";
import { HeadObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { db } from "@/lib/prisma";
import { r2, BUCKET, UPLOAD_RULES, triggerSync } from "@/lib/storage/r2";

export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { sourceId } = await request.json().catch(() => ({}));
  const source = await db.source.findFirst({ where: { id: String(sourceId), ownerId: userId } });
  if (!source) return Response.json({ error: "not_found" }, { status: 404 });

  try {
    const head = await r2.send(new HeadObjectCommand({ Bucket: BUCKET, Key: source.r2Key }));
    const ext = source.r2Key.split(".").pop()!;
    if ((head.ContentLength ?? 0) > (UPLOAD_RULES[ext]?.max ?? 0)) {
      await r2.send(new DeleteObjectCommand({ Bucket: BUCKET, Key: source.r2Key }));
      await db.source.delete({ where: { id: source.id } });
      return Response.json({ error: "file_too_large" }, { status: 413 });
    }
  } catch {
    return Response.json({ error: "upload_missing" }, { status: 404 });
  }

  await triggerSync();
  return Response.json({ status: "INDEXING" });
}