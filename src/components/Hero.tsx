import { useEffect, useState } from "react";
import { categories, terms } from "../data";
import { swaps } from "../data/translator";
import type { TabId } from "../nav";

const demoIdx = [0, 4, 9, 11];

export function Hero({ onSearch, onNav }: { onSearch: (q: string) => void; onNav: (t: TabId) => void }) {
  const [i, setI] = useState(0);
  const [q, setQ] = useState("");

  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % demoIdx.length), 5200);
    return () => clearInterval(t);
  }, []);

  const swap = swaps[demoIdx[i]];
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(q);
  };

  const quick = ["bokeh", "bug report", "cite sources", "JSON", "negative prompt", "persona"];

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="bg-grid absolute inset-0" aria-hidden />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[120px]" aria-hidden />
      <div className="pointer-events-none absolute right-0 top-40 h-72 w-72 rounded-full bg-violet-500/15 blur-[100px]" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pt-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-slate-300 ring-1 ring-white/10">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Zero barrier · zero jargon · free knowledge base
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl">
            Talk to AI in the words
            <br />
            <span className="text-gradient">it understands best.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            zkPrompt isn't a course on "prompt tricks". It's a living dictionary of the <em className="not-italic text-white">terms, phrases and structures</em>{" "}
            that make an AI understand you the first time, for images, web search, code, chat and more.
          </p>

          <form onSubmit={submit} className="mt-8 max-w-xl">
            <div className="flex rounded-2xl bg-panel p-1.5 ring-1 ring-white/12 focus-within:ring-2 focus-within:ring-emerald-400/60">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="What do you want AI to do? e.g. 'edit a photo'"
                aria-label="Search zkPrompt"
                className="min-w-0 flex-1 bg-transparent px-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />
              <button className="rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110">
                Search terms
              </button>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span>Try:</span>
              {quick.map((w) => (
                <button
                  type="button"
                  key={w}
                  onClick={() => onSearch(w)}
                  className="rounded-full bg-white/5 px-2.5 py-1 text-slate-300 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white"
                >
                  {w}
                </button>
              ))}
            </div>
          </form>

          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-6">
            {[
              [`${terms.length}`, "terms explained"],
              [`${categories.length}`, "topics covered"],
              [`${swaps.length}`, "before → after fixes"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="text-2xl font-bold text-white sm:text-3xl">{n}</dt>
                <dd className="mt-0.5 text-xs text-slate-400 sm:text-sm">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Live demo */}
        <div className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-emerald-400/20 via-transparent to-violet-500/20 blur-2xl" aria-hidden />
          <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-panel/90 shadow-2xl shadow-black/50 backdrop-blur">
            <div className="flex items-center gap-1.5 border-b border-white/8 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              <span className="ml-3 font-mono text-xs text-slate-500">human → AI language</span>
            </div>
            <div key={i} className="animate-fade-up space-y-4 p-5 sm:p-6">
              <div>
                <p className="mb-1.5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-rose-300/80">
                  <span aria-hidden>😕</span> What people type
                </p>
                <p className="rounded-2xl rounded-tl-sm bg-white/5 px-4 py-3 text-slate-300">{swap.human}</p>
              </div>
              <div className="flex justify-center text-slate-600" aria-hidden>
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14m0 0 6-6m-6 6-6-6" /></svg>
              </div>
              <div>
                <p className="mb-1.5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-emerald-300">
                  <span aria-hidden>✅</span> What AI understands
                </p>
                <p className="rounded-2xl rounded-tl-sm bg-emerald-400/10 px-4 py-3 font-mono text-[13px] leading-relaxed text-emerald-100 ring-1 ring-emerald-400/25">
                  {swap.ai}
                </p>
              </div>
              <p className="text-xs leading-relaxed text-slate-400">
                <span className="font-semibold text-slate-300">Why it works: </span>
                {swap.why}
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-white/8 px-5 py-3">
              <div className="flex gap-1.5">
                {demoIdx.map((_, n) => (
                  <button
                    key={n}
                    onClick={() => setI(n)}
                    aria-label={`Show example ${n + 1}`}
                    className={`h-1.5 rounded-full transition-all ${n === i ? "w-6 bg-emerald-400" : "w-1.5 bg-white/20 hover:bg-white/40"}`}
                  />
                ))}
              </div>
              <button onClick={() => onNav("translator")} className="text-xs font-medium text-emerald-300 hover:text-emerald-200">
                See all {swaps.length} examples →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
