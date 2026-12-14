"use client";
import { useEffect, useState } from "react";

type Row = {
  claim: string; authorityClass: string; verification: string;
  userVisibleLabel: string; supportingQuote: string | null;
  source: { title: string; lectureTitle: string | null; weekNumber: number | null } | null;
};

const BADGE: Record<string, string> = {
  COURSE_APPROVED: "bg-primary text-canvas",
  INSTITUTIONALLY_APPROVED: "bg-primary text-canvas",
  GENERAL_ACADEMIC: "bg-bronze text-canvas",
  USER_PROVIDED: "bg-gold text-umber",
  MODEL_SYNTHESIS: "bg-sand text-stone",
  UNSUPPORTED_INFERENCE: "bg-danger text-canvas",
};

export default function EvidencePanel({ url }: { url: string }) {
  const [rows, setRows] = useState<Row[]>([]);
  useEffect(() => {
    fetch(url).then((r) => (r.ok ? r.json() : { rows: [] })).then((d) => setRows(d.rows));
  }, [url]);
  if (!rows.length) return null;

  return (
    <aside className="mt-2 rounded-2xl border border-brand-gold/40 bg-canvas p-4">
      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-brand-stone">Evidence origin</p>
      <ul className="space-y-3">
        {rows.map((r, i) => (
          <li key={i} className="border-b border-sand pb-3 text-sm text-primary">
            <span className={`mr-2 rounded px-2 py-0.5 text-[10px] font-bold uppercase ${BADGE[r.authorityClass] ?? ""}`}>
              {r.userVisibleLabel}
            </span>
            <span className="text-xs text-brand-stone">
              {r.verification.toLowerCase()}
              {r.source ? ` · ${r.source.title}${r.source.weekNumber ? `, week ${r.source.weekNumber}` : ""}` : ""}
            </span>
            <p className="mt-1">{r.claim}</p>
            {r.supportingQuote && <p className="mt-1 text-xs italic text-brand-stone">“{r.supportingQuote}”</p>}
          </li>
        ))}
      </ul>
    </aside>
  );
}