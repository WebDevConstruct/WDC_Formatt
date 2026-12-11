// components/CookieBanner.tsx
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { LEGAL_VERSION } from "@/lib/age";

export default function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => { setShow(!localStorage.getItem("wdc_cookie_choice")); }, []);
  const choose = (v: "accepted" | "rejected") => {
    localStorage.setItem("wdc_cookie_choice", JSON.stringify({ v, version: LEGAL_VERSION, at: Date.now() }));
    fetch("/api/consent/cookies", { method: "POST", body: JSON.stringify({ accepted: v === "accepted", version: LEGAL_VERSION }) });
    setShow(false);
  };
  if (!show) return null;
  return (
    <div role="dialog" aria-label="Cookie notice" className="fixed
flex flex-col h-full justify-center items-center backdrop-blur-sm
    inset-x-0 bottom-0 z-50 border-t-2 border-gold 
    p-5 shadow-[0_-12px_32px_rgba(72,60,50,0.12)]">
      <div className="mx-auto flex max-w-4xl flex-col py-10 px-3 gap-4 md:flex-row 
      md:items-center bg-canvas bg-wdc-surface-blend  rounded-lg border-s-brand-stone  ">
        <p className="flex-1 text-base text-primary">We use essential cookies to keep you signed in. With your permission we also use optional cookies to improve the product. See our <Link href="/cookies" className="font-bold underline decoration-gold">Cookie Policy</Link>.</p>
        <div className="flex gap-3">
          <button onClick={() => choose("rejected")} className="border 
          border-primary px-5 py-2 text-xs font-black uppercase tracking-widest text-primary hover:bg-sand">Reject optional</button>
          <button onClick={() => choose("accepted")} className="bg-primary
           px-5 py-2 text-xs text-white font-black uppercase tracking-widest text-canvas hover:bg-umber">Accept all</button>
        </div>
      </div>
    </div>
  );
}