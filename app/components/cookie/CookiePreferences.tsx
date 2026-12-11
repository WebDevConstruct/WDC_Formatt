// components/legal/CookiePreferences.tsx
"use client";
import { useEffect, useState } from "react";
import { LEGAL } from "@/lib/legal";

export default function CookiePreferences() {
  const [choice, setChoice] = useState<"accepted" | "rejected" | null>(null);
  useEffect(() => {
    try { setChoice(JSON.parse(localStorage.getItem("wdc_cookie_choice") ?? "null")?.v ?? null); } catch {}
  }, []);
  const save = (v: "accepted" | "rejected") => {
    localStorage.setItem("wdc_cookie_choice", JSON.stringify({ v, version: LEGAL.version, at: Date.now() }));
    fetch("/api/consent/cookies", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ accepted: v === "accepted", version: LEGAL.version }) });
    setChoice(v);
  };
  return (
    <div className="rounded-2xl border-2 border-gold/40 bg-canvas p-6">
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-stone">Your current choice</p>
      <p className="mt-1 font-serif text-xl text-primary">
        {choice === "accepted" ? "Optional cookies: accepted" : choice === "rejected" ? "Optional cookies: rejected" : "No choice made yet"}
      </p>
      <div className="mt-4 flex gap-3">
        <button onClick={() => save("rejected")} className="border border-primary px-5 py-2 text-xs font-black uppercase tracking-widest text-primary hover:bg-sand">Reject optional</button>
        <button onClick={() => save("accepted")} className="bg-primary px-5 py-2 text-xs font-black uppercase tracking-widest text-canvas hover:bg-umber">Accept optional</button>
      </div>
      <p className="mt-3 text-xs text-stone">You can change this at any time. Withdrawing consent does not affect earlier use.</p>
    </div>
  );
}