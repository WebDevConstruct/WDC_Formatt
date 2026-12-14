// lib/storage/r2.ts
import { S3Client } from "@aws-sdk/client-s3";

export const r2 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.CF_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
});
export const BUCKET = process.env.R2_BUCKET!;

const MiB = 1024 * 1024;
export const UPLOAD_RULES: Record<string, { mime: string; max: number }> = {
  pdf:  { mime: "application/pdf", max: 4 * MiB },   // raise to 10 MiB if OCR is enabled on the instance
  md:   { mime: "text/markdown", max: 10 * MiB },
  txt:  { mime: "text/plain", max: 10 * MiB },
  docx: { mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", max: 4 * MiB },
};
export const MAX_SOURCES_PER_USER = 5;

export async function triggerSync() {
  const url = `https://api.cloudflare.com/client/v4/accounts/${process.env.CF_ACCOUNT_ID}/ai-search/instances/${process.env.CF_AI_SEARCH_INSTANCE}/jobs`;
  await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.CF_AI_SEARCH_TOKEN}` },
  }).catch(() => {}); // rate-limited or failed: the scheduled sync still catches it
}