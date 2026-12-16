import { cn } from "../utils/cn";

const parts = [
  { key: "Role", icon: "🎭", color: "bg-violet-400/20 text-violet-100 ring-violet-400/40", dot: "bg-violet-400", desc: "Who should the AI be?" },
  { key: "Task", icon: "🎯", color: "bg-emerald-400/20 text-emerald-100 ring-emerald-400/40", dot: "bg-emerald-400", desc: "The one thing to do (start with a verb)." },
  { key: "Context", icon: "🧭", color: "bg-sky-400/20 text-sky-100 ring-sky-400/40", dot: "bg-sky-400", desc: "Facts about your situation it can't guess." },
  { key: "Format", icon: "📐", color: "bg-amber-400/20 text-amber-100 ring-amber-400/40", dot: "bg-amber-400", desc: "The shape of the answer: table, bullets, JSON…" },
  { key: "Constraints", icon: "🚧", color: "bg-rose-400/20 text-rose-100 ring-rose-400/40", dot: "bg-rose-400", desc: "Limits: length, tone, what to avoid." },
  { key: "Example", icon: "🧪", color: "bg-fuchsia-400/20 text-fuchsia-100 ring-fuchsia-400/40", dot: "bg-fuchsia-400", desc: "A sample of what good looks like." },
];

const sentence: Array<[string, number]> = [
  ["Act as a friendly travel planner. ", 0],
  ["Plan a 3-day trip to Kyoto ", 1],
  ["for two adults who love food and quiet places, travelling in November on a mid-range budget. ", 2],
  ["Give a day-by-day table with Morning / Afternoon / Evening. ", 3],
  ["Max 2 attractions per day and avoid tourist crowds. ", 4],
  ["Style example: 'Day 1 Morning: Fushimi Inari at sunrise, before the tour groups arrive.'", 5],
];

const rules = [
  { n: "01", t: "Be specific, not long", d: "Precision beats length. 'A 90-word email, polite but firm' beats three paragraphs of rambling." },
  { n: "02", t: "Give what it can't guess", d: "The AI doesn't know your audience, budget, tools or goal. One sentence of context changes everything." },
  { n: "03", t: "Show, don't describe", d: "Two examples of the output you want teach more than a page of rules." },
  { n: "04", t: "Say what to keep", d: "When editing, name what must stay unchanged. 'Only change X. Keep everything else.'" },
  { n: "05", t: "One job per message", d: "Big goals work better as steps: plan → draft → refine. Split, then combine." },
  { n: "06", t: "Name the format", d: "Table, checklist, JSON, email, 5 bullets. If you don't choose, the AI will pick a wall of text." },
  { n: "07", t: "Verify what matters", d: "Facts, numbers, links, health, law and money get checked. The AI sounds sure even when it isn't." },
  { n: "08", t: "Iterate like a conversation", d: "The first answer is a draft. React to it: 'shorter', 'more formal', 'use my example in point 2'." },
];

export function Formula() {
  return (
    <section id="formula" className="scroll-mt-20 border-y border-white/8 bg-panel/40">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">The zk Formula</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Six building blocks behind almost every great prompt</h2>
          <p className="mt-3 text-slate-400">
            You don't need all six every time. But when an answer disappoints, one of these is usually missing.
          </p>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {parts.map((p, n) => (
            <div key={p.key} className="rounded-2xl border border-white/8 bg-ink/60 p-4">
              <div className="flex items-center gap-2">
                <span className={cn("h-2 w-2 rounded-full", p.dot)} />
                <span className="text-[11px] font-mono text-slate-500">0{n + 1}</span>
              </div>
              <p className="mt-2 text-lg" aria-hidden>{p.icon}</p>
              <h3 className="font-semibold text-white">{p.key}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{p.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-ink/70 p-5 sm:p-7">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-slate-500">Anatomy of a strong prompt</p>
          <p className="text-[15px] leading-9 text-slate-200 sm:text-base sm:leading-10">
            {sentence.map(([text, idx]) => (
              <span key={idx} className={cn("mr-1 rounded-md px-1.5 py-0.5 ring-1 box-decoration-clone", parts[idx].color)}>
                {text}
              </span>
            ))}
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-400">
            {parts.map((p) => (
              <span key={p.key} className="inline-flex items-center gap-1.5">
                <span className={cn("h-2 w-2 rounded-full", p.dot)} />
                {p.key}
              </span>
            ))}
          </div>
        </div>

        <h3 className="mt-16 text-2xl font-bold tracking-tight text-white">8 golden rules of AI communication</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {rules.map((r) => (
            <div key={r.n} className="rounded-2xl border border-white/8 bg-ink/60 p-5 transition hover:border-emerald-400/30">
              <span className="font-mono text-sm text-emerald-400">{r.n}</span>
              <h4 className="mt-2 font-semibold text-white">{r.t}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{r.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
