import { useEffect, useMemo, useRef, useState } from "react";
import { categories, terms, type CategoryId, type Level } from "../data";
import { cn } from "../utils/cn";
import { TermCard } from "./TermCard";

export type CategoryFilter = CategoryId | "all";

interface Props {
  query: string;
  setQuery: (q: string) => void;
  category: CategoryFilter;
  setCategory: (c: CategoryFilter) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
}

const levels: Array<Level | "All"> = ["All", "Beginner", "Intermediate", "Advanced"];
const PAGE = 24;

function score(t: (typeof terms)[number], q: string): number {
  const term = t.term.toLowerCase();
  if (term === q) return 100;
  if (term.startsWith(q)) return 80;
  if (term.includes(q)) return 60;
  if (t.aka?.some((a) => a.toLowerCase().includes(q))) return 45;
  if (t.short.toLowerCase().includes(q)) return 30;
  if (t.example.toLowerCase().includes(q)) return 20;
  if (t.explain.toLowerCase().includes(q) || t.tip?.toLowerCase().includes(q)) return 10;
  return 0;
}

export function Glossary({ query, setQuery, category, setCategory, savedIds, onToggleSave }: Props) {
  const [level, setLevel] = useState<Level | "All">("All");
  const [savedOnly, setSavedOnly] = useState(false);
  const [sortAZ, setSortAZ] = useState(false);
  const [limit, setLimit] = useState(PAGE);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => setLimit(PAGE), [query, category, level, savedOnly, sortAZ]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const counts = useMemo(() => {
    const m: Record<string, number> = { all: terms.length };
    for (const t of terms) m[t.category] = (m[t.category] ?? 0) + 1;
    return m;
  }, []);

  const q = query.trim().toLowerCase();

  const results = useMemo(() => {
    let list = terms.filter(
      (t) =>
        (category === "all" || t.category === category) &&
        (level === "All" || t.level === level) &&
        (!savedOnly || savedIds.includes(t.id)),
    );
    if (q) {
      list = list
        .map((t) => ({ t, s: score(t, q) }))
        .filter((x) => x.s > 0)
        .sort((a, b) => b.s - a.s)
        .map((x) => x.t);
    } else if (sortAZ) {
      list = [...list].sort((a, b) => a.term.localeCompare(b.term));
    }
    return list;
  }, [q, category, level, savedOnly, sortAZ, savedIds]);

  const visible = results.slice(0, limit);
  const activeCat = categories.find((c) => c.id === category);
  const hasFilters = q || category !== "all" || level !== "All" || savedOnly;

  const reset = () => {
    setQuery("");
    setCategory("all");
    setLevel("All");
    setSavedOnly(false);
  };

  return (
    <section id="glossary" className="scroll-mt-20 mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">The Glossary</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {terms.length} terms AI understands, explained simply
        </h2>
        <p className="mt-3 text-slate-400">
          Every term has a plain-language meaning, a copy-ready example, and tips on what to avoid. Search, filter by topic or
          skill level, and save the ones you use most.
        </p>
      </div>

      {/* Search */}
      <div className="sticky top-14 z-30 -mx-4 mt-8 border-y border-white/8 bg-ink/85 px-4 py-3 backdrop-blur-xl sm:mx-0 sm:rounded-2xl sm:border">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <svg className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search terms, e.g. 'bokeh', 'summarize', 'bug', 'JSON'…"
              aria-label="Search the glossary"
              className="w-full rounded-xl border border-white/10 bg-panel py-2.5 pl-10 pr-20 text-sm text-white placeholder:text-slate-500 focus:border-emerald-400/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/20"
            />
            {query ? (
              <button onClick={() => setQuery("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs text-slate-400 hover:bg-white/10 hover:text-white">
                Clear
              </button>
            ) : (
              <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[11px] text-slate-500 sm:block">
                /
              </kbd>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-xl bg-panel p-1 ring-1 ring-white/10" role="group" aria-label="Skill level">
              {levels.map((l) => (
                <button
                  key={l}
                  onClick={() => setLevel(l)}
                  aria-pressed={level === l}
                  className={cn(
                    "rounded-lg px-2.5 py-1.5 text-xs font-medium transition",
                    level === l ? "bg-white/12 text-white" : "text-slate-400 hover:text-white",
                  )}
                >
                  {l}
                </button>
              ))}
            </div>
            <button
              onClick={() => setSavedOnly((s) => !s)}
              aria-pressed={savedOnly}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium ring-1 transition",
                savedOnly ? "bg-amber-400/15 text-amber-200 ring-amber-400/40" : "bg-panel text-slate-300 ring-white/10 hover:text-white",
              )}
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill={savedOnly ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} strokeLinejoin="round">
                <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
              Saved ({savedIds.length})
            </button>
            <button
              onClick={() => setSortAZ((s) => !s)}
              aria-pressed={sortAZ}
              className={cn(
                "rounded-xl px-3 py-2 text-xs font-medium ring-1 transition",
                sortAZ ? "bg-white/12 text-white ring-white/20" : "bg-panel text-slate-300 ring-white/10 hover:text-white",
              )}
            >
              A–Z
            </button>
          </div>
        </div>
      </div>

      {/* Category chips */}
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Topics">
        <button
          onClick={() => setCategory("all")}
          aria-pressed={category === "all"}
          className={cn(
            "rounded-full px-3.5 py-1.5 text-xs font-medium ring-1 transition",
            category === "all" ? "bg-white text-slate-900 ring-white" : "bg-white/5 text-slate-300 ring-white/10 hover:bg-white/10",
          )}
        >
          All topics · {counts.all}
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setCategory(c.id)}
            aria-pressed={category === c.id}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-xs font-medium ring-1 transition",
              category === c.id ? c.active : "bg-white/5 text-slate-300 ring-white/10 hover:bg-white/10",
            )}
          >
            <span aria-hidden className="mr-1">{c.emoji}</span>
            {c.name} · {counts[c.id]}
          </button>
        ))}
      </div>

      {activeCat && (
        <p className="mt-4 text-sm text-slate-400">
          <span className={cn("font-semibold", activeCat.text)}>{activeCat.name}:</span> {activeCat.blurb}
        </p>
      )}

      <div className="mt-6 flex items-center justify-between text-sm text-slate-400" aria-live="polite">
        <span>
          Showing <span className="font-semibold text-white">{Math.min(visible.length, results.length)}</span> of{" "}
          <span className="font-semibold text-white">{results.length}</span> terms
        </span>
        {hasFilters && (
          <button onClick={reset} className="text-emerald-400 hover:text-emerald-300">
            Reset filters
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-white/15 p-12 text-center">
          <p className="text-4xl">🔭</p>
          <h3 className="mt-3 text-lg font-semibold text-white">No terms found</h3>
          <p className="mx-auto mt-1 max-w-md text-sm text-slate-400">
            {savedOnly && savedIds.length === 0
              ? "You haven't saved any terms yet. Tap the bookmark icon on a card to keep it here."
              : "Try a shorter word, a synonym (e.g. 'fix' instead of 'debug'), or reset the filters."}
          </p>
          <button onClick={reset} className="mt-5 rounded-xl bg-white/10 px-4 py-2 text-sm font-medium text-white hover:bg-white/15">
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-4 grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((t) => (
            <TermCard key={t.id} term={t} saved={savedIds.includes(t.id)} onToggleSave={onToggleSave} highlight={q} />
          ))}
        </div>
      )}

      {visible.length < results.length && (
        <div className="mt-8 text-center">
          <button
            onClick={() => setLimit((l) => l + PAGE)}
            className="rounded-xl bg-white/8 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/10 transition hover:bg-white/12"
          >
            Show {Math.min(PAGE, results.length - visible.length)} more
          </button>
        </div>
      )}
    </section>
  );
}
