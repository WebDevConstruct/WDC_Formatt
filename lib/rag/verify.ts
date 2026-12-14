import type { Evidence } from "./retrieve";

const TAG = /\s*\{(INFERENCE|E\d+(?:\s*,\s*E\d+)*)\}\s*$/;
const words = (s: string) =>
  new Set(s.toLowerCase().match(/[a-z0-9]{4,}/g) ?? []);

const LABEL: Record<string, string> = {
  COURSE_APPROVED: "Course material",
  INSTITUTIONALLY_APPROVED: "Institutional source",
  GENERAL_ACADEMIC: "Academic source",
  USER_PROVIDED: "Your uploaded source",
};

export function verifyDocument(text: string, evidence: Evidence[]) {
  const byTag = new Map(evidence.map((e) => [e.tag, e]));
  const rows: any[] = [];
  let section: string | null = null;

  const cleaned = text
    .split("\n")
    .map((raw) => {
      const line = raw.trimEnd();
      if (/^#{1,6}\s/.test(line)) {
        section = line.replace(/^#+\s*/, "").slice(0, 120);
        return line;
      }
      const m = line.match(TAG);
      const claim = line.replace(TAG, "").trim();
      if (claim.split(/\s+/).length < 6) return m ? claim : line; // too short to track

      if (!m) {
        rows.push({ sectionPath: section, claim, authorityClass: "UNSUPPORTED_INFERENCE", verification: "UNVERIFIED", userVisibleLabel: "Unsourced" });
        return claim;
      }
      if (m[1] === "INFERENCE") {
        rows.push({ sectionPath: section, claim, authorityClass: "MODEL_SYNTHESIS", verification: "UNVERIFIED", userVisibleLabel: "AI synthesis" });
        return claim;
      }

      const cited = m[1].split(",").map((t) => byTag.get(t.trim())).filter(Boolean) as Evidence[];
      if (!cited.length) {
        rows.push({ sectionPath: section, claim, authorityClass: "UNSUPPORTED_INFERENCE", verification: "REJECTED", userVisibleLabel: "Invalid citation" });
        return claim;
      }

      const cw = words(claim);
      let best = cited[0];
      let bestScore = 0;
      for (const e of cited) {
        const ew = words(e.text);
        const hit = [...cw].filter((w) => ew.has(w)).length;
        const score = cw.size ? hit / cw.size : 0;
        if (score > bestScore) { best = e; bestScore = score; }
      }
      const verification = bestScore >= 0.4 ? "VERIFIED" : bestScore >= 0.2 ? "PARTIAL" : "UNVERIFIED";
      rows.push({
        sectionPath: section,
        claim,
        authorityClass: best.authorityClass,
        sourceId: best.sourceId,
        chunkRef: best.chunkRef,
        supportingQuote: best.text.slice(0, 280),
        verification,
        overlapScore: Number(bestScore.toFixed(3)),
        userVisibleLabel: verification === "UNVERIFIED" ? "Unverified citation" : (LABEL[best.authorityClass] ?? "Source"),
      });
      return claim;
    })
    .join("\n");

  return { cleaned, rows };
}