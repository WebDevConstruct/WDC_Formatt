// app/api/sources/upload-url/route.ts
import { auth } from "@clerk/nextjs/server";
import { randomUUID } from "crypto";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { db } from "@/lib/prisma";
import { r2, BUCKET, UPLOAD_RULES, MAX_SOURCES_PER_USER } from "@/lib/storage/r2";

export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const user = await db.user.findUnique({
    where: { clerkId: userId },
    select: { guardianRequired: true },
  });
  if (!user) return Response.json({ error: "profile_incomplete", redirect: "/onboarding" }, { status: 403 });
  if (user.guardianRequired) {
    const g = await db.guardianConsent.findUnique({ where: { userId }, select: { status: true } });
    if (g?.status !== "GRANTED") return Response.json({ error: "guardian_pending" }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const fileName = String(body?.fileName ?? "").slice(0, 150);
  const size = Number(body?.fileSizeBytes);
  const checksum = String(body?.checksum ?? "");
  const ext = fileName.split(".").pop()?.toLowerCase() ?? "";
  const rule = UPLOAD_RULES[ext];

  if (!rule) return Response.json({ error: "unsupported_type" }, { status: 400 });
  if (!Number.isFinite(size) || size <= 0 || size > rule.max)
    return Response.json({ error: "file_too_large", maxBytes: rule.max }, { status: 413 });
  if (!/^[a-f0-9]{64}$/.test(checksum)) return Response.json({ error: "bad_checksum" }, { status: 400 });

  const dup = await db.source.findUnique({ where: { ownerId_checksum: { ownerId: userId, checksum } } });
  if (dup) return Response.json({ sourceId: dup.id, duplicate: true });

  const count = await db.source.count({ where: { ownerId: userId } });
  if (count >= MAX_SOURCES_PER_USER) return Response.json({ error: "source_limit" }, { status: 403 });

  const key = `users/${userId}/${randomUUID()}.${ext}`;
  const source = await db.source.create({
    data: {
      ownerId: userId,
      title: fileName.replace(/\.[^.]+$/, "").replace(/[<>]/g, ""),
      origin: "STUDENT_UPLOAD",
      authorityClass: "USER_PROVIDED",
      reviewStatus: "PENDING_REVIEW",
      r2Key: key,
      checksum,
    },
  });

  const uploadUrl = await getSignedUrl(
    r2,
    new PutObjectCommand({ Bucket: BUCKET, Key: key, ContentType: rule.mime, ContentLength: size }),
    { expiresIn: 120 }
  );
  return Response.json({ sourceId: source.id, uploadUrl, contentType: rule.mime });
}