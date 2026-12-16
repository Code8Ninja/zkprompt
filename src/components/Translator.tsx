import { useMemo, useState } from "react";
import { categories, categoryMap, type CategoryId } from "../data";
import { swaps } from "../data/translator";
import { cn } from "../utils/cn";
import { CopyButton } from "./CopyButton";

export function Translator() {
  const [cat, setCat] = useState<CategoryId | "all">("all");

  const used = useMemo(() => categories.filter((c) => swaps.some((s) => s.category === c.id)), []);
  const list = swaps.filter((s) => cat === "all" || s.category === cat);

  return (
    <section id="translator" className="scroll-mt-20 mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">Human → AI Translator</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">How to say it so AI gets it</h2>
        <p className="mt-3 text-slate-400">
          Real everyday requests, rewritten in the language AI responds to best. Copy, replace the brackets with your own details, and
          send.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          onClick={() => setCat("all")}
          aria-pressed={cat === "all"}
          className={cn(
            "rounded-full px-3.5 py-1.5 text-xs font-medium ring-1 transition",
            cat === "all" ? "bg-white text-slate-900 ring-white" : "bg-white/5 text-slate-300 ring-white/10 hover:bg-white/10",
          )}
        >
          All · {swaps.length}
        </button>
        {used.map((c) => (
          <button
            key={c.id}
            onClick={() => setCat(c.id)}
            aria-pressed={cat === c.id}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-xs font-medium ring-1 transition",
              cat === c.id ? c.active : "bg-white/5 text-slate-300 ring-white/10 hover:bg-white/10",
            )}
          >
            <span aria-hidden className="mr-1">{c.emoji}</span>
            {c.name}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {list.map((s) => {
          const c = categoryMap[s.category];
          return (
            <div key={s.human + s.ai} className="animate-fade-up overflow-hidden rounded-2xl border border-white/8 bg-panel/80">
              <div className="flex items-center justify-between border-b border-white/8 px-4 py-2.5">
                <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1", c.badge)}>
                  <span aria-hidden>{c.emoji}</span>
                  {c.name}
                </span>
              </div>
              <div className="space-y-3 p-4">
                <div className="flex gap-3">
                  <span className="mt-0.5 text-lg" aria-hidden>😕</span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-rose-300/80">Instead of</p>
                    <p className="mt-0.5 text-slate-400 line-through decoration-rose-400/40">{s.human}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="mt-0.5 text-lg" aria-hidden>✅</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-emerald-300">Say this</p>
                      <CopyButton text={s.ai} />
                    </div>
                    <p className="mt-1.5 rounded-xl bg-emerald-400/8 p-3 font-mono text-[12.5px] leading-relaxed text-emerald-100 ring-1 ring-emerald-400/20">
                      {s.ai}
                    </p>
                  </div>
                </div>
                <p className="border-t border-white/8 pt-3 text-xs leading-relaxed text-slate-400">
                  <span className="font-semibold text-slate-300">Why it works: </span>
                  {s.why}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
