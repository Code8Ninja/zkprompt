import { categories, terms, type CategoryId } from "../data";
import { cn } from "../utils/cn";

const popular: CategoryId[] = ["image", "search", "code", "chat"];

export function Topics({ onPick }: { onPick: (c: CategoryId) => void }) {
  return (
    <section id="topics" className="scroll-mt-20 mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">Browse by topic</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">What are you trying to do with AI?</h2>
        <p className="mt-3 text-slate-400">
          Pick a goal. Each topic has its own vocabulary, and knowing it is the difference between "close enough" and "exactly what I
          wanted".
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c) => {
          const n = terms.filter((t) => t.category === c.id).length;
          const sample = terms.filter((t) => t.category === c.id).slice(0, 3);
          return (
            <button
              key={c.id}
              onClick={() => onPick(c.id)}
              className="group relative overflow-hidden rounded-2xl border border-white/8 bg-panel/80 p-5 text-left transition hover:-translate-y-0.5 hover:border-white/25"
            >
              <div className={cn("pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br to-transparent opacity-70 blur-2xl transition group-hover:opacity-100", c.glow)} />
              {popular.includes(c.id) && (
                <span className="absolute right-4 top-4 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-200">
                  Popular
                </span>
              )}
              <div className="relative">
                <span className="text-3xl" aria-hidden>{c.emoji}</span>
                <h3 className={cn("mt-3 font-semibold text-white")}>{c.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">{c.blurb}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {sample.map((s) => (
                    <span key={s.id} className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-slate-400">
                      {s.term.split(" / ")[0]}
                    </span>
                  ))}
                </div>
                <p className={cn("mt-4 text-xs font-semibold", c.text)}>
                  {n} terms <span className="inline-block transition group-hover:translate-x-1">→</span>
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
