// components/legal/Section.tsx
export function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 space-y-3">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function Toc({ items }: { items: { id: string; title: string }[] }) {
  return (
    <nav className="rounded-xl border border-sand bg-sand/40 p-5 text-sm">
      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-stone">Contents</p>
      <ol className="list-decimal space-y-1 pl-5">
        {items.map(i => <li key={i.id}><a href={`#${i.id}`} className="text-primary underline decoration-gold underline-offset-4">{i.title}</a></li>)}
      </ol>
    </nav>
  );
}