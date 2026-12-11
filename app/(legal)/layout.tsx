// app/(legal)/layout.tsx
import { LEGAL_VERSION } from "@/lib/age";
export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-[#F2F0E9] px-6 py-16 text-primary">
      <article className="mx-auto max-w-3xl border-t-4 border-gold bg-canvas">
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-stone">Version {LEGAL_VERSION}</p>
        <div className="prose-headings:font-serif prose-headings:text-primary mt-4 space-y-6 text-[15px] leading-7 [&_h1]:font-serif [&_h1]:text-4xl [&_h2]:mt-10 [&_h2]:border-b [&_h2]:border-sand [&_h2]:pb-2 [&_h2]:font-serif [&_h2]:text-2xl">
          {children}
        </div>
      </article>
    </main>
  );
}