"use client";
import { useSignUp } from "@clerk/nextjs";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ageCategory, LEGAL_VERSION } from "@/lib/age";

const DEPARTMENTS = ["Accounting","Actuarial Science","Finance","Business Administration",
  "Employment Relations & HRM","Insurance","Procurement","Taxation"];
const LEVELS = [["L100","100 Level"],["L200","200 Level"],["L300","300 Level"],
  ["L400","400 Level"],["L500","500 Level"],["L600","600 Level"],["POSTGRADUATE","Postgraduate"]];

const field = "w-full border-b border-gold/40 bg-transparent p-4 font-mono text-sm text-primary outline-none focus:border-gold";
const label = "text-[11px] font-bold uppercase tracking-[0.2em] text-bronze";

export default function SignUpPage() {
  const { signUp, fetchStatus } = useSignUp();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [f, setF] = useState({ username:"", email:"", password:"", department:"", level:"",
    dob:"", guardianEmail:"", terms:false, privacy:false });
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k: string, v: string | boolean) => setF(p => ({ ...p, [k]: v }));

  const cat = f.dob ? ageCategory(new Date(f.dob)) : null;

  if (fetchStatus === "fetching") {
    return <div className="flex min-h-screen items-center justify-center bg-canvas font-mono text-[10px] uppercase tracking-widest text-stone animate-pulse">Initializing secure connection…</div>;
  }

  const goToProfile = () => {
    if (!f.username || !f.email || f.password.length < 8) return setError("Enter a username, valid email and a password of at least 8 characters.");
    setError(""); setStep(2);
  };

  const submitProfile = async () => {
    if (!signUp) return;
    if (!f.department || !f.level || !f.dob) return setError("Complete department, level and date of birth.");
    if (cat === "BLOCKED") return setError("WDC Formatt is available to users aged 15 and above.");
    if (cat === "MINOR" && !/^\S+@\S+\.\S+$/.test(f.guardianEmail)) return setError("A parent or guardian email is required for users under 18.");
    if (!f.terms || !f.privacy) return setError("Accept the Terms and the Privacy Policy to continue.");
    setError(""); setBusy(true);
    try {
      const { error: e1 } = await signUp.create({ emailAddress: f.email, username: f.username });
      if (e1) return setError("Email or username already in use, or invalid.");
      const { error: e2 } = await signUp.password({ password: f.password });
      if (e2) return setError("Password must be at least 8 characters.");
      const { error: e3 } = await signUp.verifications.sendEmailCode();
      if (e3) return setError("Could not send the verification code.");
      setStep(3);
    } catch { setError("Initialization failed."); }
    finally { setBusy(false); }
  };

  const verify = async () => {
    if (!signUp) return;
    setBusy(true);
    try {
      const { error: v } = await signUp.verifications.verifyEmailCode({ code });
      if (v) return setError("Invalid verification code.");
      const { error: fin } = await signUp.finalize();
      if (fin) return setError("Error completing sign-up.");
      const res = await fetch("/api/scholars", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ department: f.department, level: f.level, dateOfBirth: f.dob,
          guardianEmail: cat === "MINOR" ? f.guardianEmail : null,
          consents: { terms: f.terms, privacy: f.privacy, version: LEGAL_VERSION } }),
      });
      if (res.ok) router.replace("/dashboard");
      else setError("Account created but profile sync failed. Please retry.");
    } catch { setError("Unable to complete sign-up."); }
    finally { setBusy(false); }
  };

  const btn = "w-full bg-primary p-5 text-[11px] font-black uppercase tracking-widest text-white transition-colors hover:bg-brand-umber disabled:opacity-50";

  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas p-6 font-sans text-primary selection:bg-brand-gold selection:text-umber">
      <motion.div layout className="relative w-full max-w-lg rounded-[2rem] border-2 border-brand-gold/30 bg-canvas p-12 shadow-[24px_24px_0_rgba(212,175,55,0.08)]">
        <header className="mb-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-12 bg-brand-gold" />
            <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-bronze">Step 0{step} / 03</span>
          </div>
          <h1 className="font-serif text-4xl italic leading-tight text-primary">
            Scholar <br /><span className="not-italic text-brand-gold">Authorization</span>
          </h1>
        </header>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="s1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <div className="flex flex-col gap-2"><label className={label}>Username</label>
                <input className={field} placeholder="John" onChange={e => set("username", e.target.value)} /></div>
              <div className="flex flex-col gap-2"><label className={label}>Email Address</label>
                <input type="email" className={field} placeholder="example@mail.com" onChange={e => set("email", e.target.value)} /></div>
              <div className="flex flex-col gap-2"><label className={label}>Password</label>
                <input type="password" className={field} placeholder="At least 8 characters" onChange={e => set("password", e.target.value)} /></div>
              <button onClick={goToProfile} className={btn}>Continue →</button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="s2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <div className="flex flex-col gap-2"><label className={label}>Department</label>
                <select className={field} value={f.department} onChange={e => set("department", e.target.value)}>
                  <option value="" disabled>Choose department…</option>
                  {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
                </select></div>
              <div className="flex flex-col gap-2"><label className={label}>Current Level</label>
                <select className={field} value={f.level} onChange={e => set("level", e.target.value)}>
                  <option value="" disabled>Choose level…</option>
                  {LEVELS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select></div>
              <div className="flex flex-col gap-2"><label className={label}>Date of Birth</label>
                <input type="date" className={field} max={new Date().toISOString().slice(0,10)} onChange={e => set("dob", e.target.value)} />
                {cat === "BLOCKED" && <p className="text-xs text-brand-danger">You must be at least 15 to use WDC Formatt.</p>}
              </div>

              {cat === "MINOR" && (
                <div className="rounded-xl border border-gold/40 bg-sand p-4">
                  <p className="mb-3 text-xs text-stone">You are under 18. A parent or guardian must approve your account before you can generate documents.</p>
                  <input type="email" className={field} placeholder="Parent / guardian email" onChange={e => set("guardianEmail", e.target.value)} />
                </div>
              )}

              <div className="space-y-3 text-xs text-stone">
                <label className="flex items-start gap-3"><input type="checkbox" className="mt-0.5 accent-primary" onChange={e => set("terms", e.target.checked)} />
                  <span>I agree to the <Link href="/terms" target="_blank" className="font-bold text-primary underline decoration-brand-gold">Terms &amp; Conditions</Link>.</span></label>
                <label className="flex items-start gap-3"><input type="checkbox" className="mt-0.5 accent-primary" onChange={e => set("privacy", e.target.checked)} />
                  <span>I have read the <Link href="/privacy" target="_blank" className="font-bold text-primary underline decoration-brand-gold">Privacy Policy</Link> and the <Link href="/cookies" target="_blank" className="font-bold text-primary underline decoration-gold">Cookie Policy</Link>.</span></label>
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="border border-primary px-6 text-[11px] font-black uppercase tracking-widest text-primary hover:bg-brand-sand">Back</button>
                <button onClick={submitProfile} disabled={busy} className={btn}>{busy ? "Working…" : "Send Verification Code →"}</button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="s3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 text-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-bronze">Enter the code sent to {f.email}</p>
              <input maxLength={6} placeholder="000000" onChange={e => setCode(e.target.value)}
                className="w-full border-b border-brand-gold bg-transparent  p-4 text-center font-mono text-4xl tracking-[0.5em] text-primary outline-none" />
              <button onClick={verify} disabled={busy} className={btn}>{busy ? "Verifying…" : "Authorize & Access System"}</button>
            </motion.div>
          )}
        </AnimatePresence>

        {error && <p className="mt-8 border border-brand-danger/30 bg-brand-danger/5 py-2 text-center text-[10px] font-black uppercase tracking-widest text-danger">{error}</p>}
      </motion.div>
    </div>
  );
}