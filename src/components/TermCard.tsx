import { useState } from "react";
import { categoryMap, type Term } from "../data";
import { cn } from "../utils/cn";
import { CopyButton } from "./CopyButton";

const levelStyle: Record<Term["level"], string> = {
  Beginner: "text-emerald-300",
  Intermediate: "text-amber-300",
  Advanced: "text-rose-300",
};
const levelDots: Record<Term["level"], number> = { Beginner: 1, Intermediate: 2, Advanced: 3 };

export function TermCard({
  term,
  saved,
  onToggleSave,
  highlight,
}: {
  term: Term;
  saved: boolean;
  onToggleSave: (id: string) => void;
  highlight: string;
}) {
  const [open, setOpen] = useState(false);
  const cat = categoryMap[term.category];

  const mark = (text: string) => {
    if (!highlight) return text;
    const i = text.toLowerCase().indexOf(highlight.toLowerCase());
    if (i === -1) return text;
    return (
      <>
        {text.slice(0, i)}
        <mark className="rounded bg-emerald-400/25 px-0.5 text-emerald-100">{text.slice(i, i + highlight.length)}</mark>
        {text.slice(i + highlight.length)}
      </>
    );
  };

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-2xl border bg-panel/80 transition",
        open ? "border-white/20 shadow-xl shadow-black/30" : "border-white/8 hover:border-white/20",
      )}
    >
      <div className={cn("pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b to-transparent opacity-60", cat.glow)} />

      <div className="relative flex items-start gap-3 p-5">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="min-w-0 flex-1 cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 rounded-lg"
        >
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium">
            <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 ring-1", cat.badge)}>
              <span aria-hidden>{cat.emoji}</span>
              {cat.name}
            </span>
            <span className={cn("inline-flex items-center gap-1", levelStyle[term.level])}>
              <span className="flex gap-0.5" aria-hidden>
                {[1, 2, 3].map((n) => (
                  <span key={n} className={cn("h-1.5 w-1.5 rounded-full", n <= levelDots[term.level] ? "bg-current" : "bg-white/15")} />
                ))}
              </span>
              {term.level}
            </span>
          </div>

          <h3 className="mt-3 text-lg font-semibold tracking-tight text-white">{mark(term.term)}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{mark(term.short)}</p>
        </button>

        <button
          type="button"
          onClick={() => onToggleSave(term.id)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${term.term} from saved` : `Save ${term.term}`}
          className={cn(
            "relative shrink-0 rounded-lg p-2 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60",
            saved ? "text-amber-300" : "text-slate-500 hover:bg-white/5 hover:text-slate-200",
          )}
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
        </button>
      </div>

      <div className="relative px-5 pb-4">
        <div className="rounded-xl bg-black/30 p-3 ring-1 ring-white/5">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">Say it like this</span>
            <CopyButton text={term.example} />
          </div>
          <p className="whitespace-pre-line font-mono text-[12.5px] leading-relaxed text-emerald-100/90">{term.example}</p>
        </div>
      </div>

      {open && (
        <div className="animate-fade-up relative space-y-3 border-t border-white/8 px-5 py-4 text-sm">
          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">Explanation</h4>
            <p className="mt-1 leading-relaxed text-slate-300">{term.explain}</p>
          </div>
          {term.tip && (
            <div className="flex gap-2.5 rounded-xl bg-emerald-400/8 p-3 ring-1 ring-emerald-400/20">
              <span aria-hidden>💡</span>
              <p className="leading-relaxed text-emerald-100/90">
                <span className="font-semibold text-emerald-300">Pro tip: </span>
                {term.tip}
              </p>
            </div>
          )}
          {term.avoid && (
            <div className="flex gap-2.5 rounded-xl bg-rose-400/8 p-3 ring-1 ring-rose-400/20">
              <span aria-hidden>⚠️</span>
              <p className="leading-relaxed text-rose-100/90">
                <span className="font-semibold text-rose-300">Avoid: </span>
                {term.avoid}
              </p>
            </div>
          )}
          {term.aka && term.aka.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">Also called</span>
              {term.aka.map((a) => (
                <span key={a} className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-slate-400">
                  {a}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="relative flex w-full items-center justify-center gap-1.5 border-t border-white/8 py-2.5 text-xs font-medium text-slate-400 transition hover:bg-white/5 hover:text-white focus:outline-none focus-visible:bg-white/5"
      >
        {open ? "Show less" : "Explanation, tips & pitfalls"}
        <svg className={cn("h-3.5 w-3.5 transition", open && "rotate-180")} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
    </article>
  );
}
