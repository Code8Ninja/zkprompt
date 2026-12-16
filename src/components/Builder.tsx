import { useMemo, useState } from "react";
import { cn } from "../utils/cn";
import { CopyButton } from "./CopyButton";

interface State {
  role: string;
  task: string;
  context: string;
  audience: string;
  format: string;
  tone: string;
  constraints: string;
  example: string;
  askFirst: boolean;
  stepByStep: boolean;
  sources: boolean;
  honest: boolean;
}

const empty: State = {
  role: "",
  task: "",
  context: "",
  audience: "",
  format: "",
  tone: "",
  constraints: "",
  example: "",
  askFirst: false,
  stepByStep: false,
  sources: false,
  honest: false,
};

const presets: Array<{ name: string; emoji: string; state: Partial<State> }> = [
  {
    name: "Email reply",
    emoji: "✉️",
    state: {
      role: "an experienced professional communicator",
      task: "Draft a reply to the email below that politely declines the request but keeps the door open",
      context: "The sender is a long-time client asking for a discount I can't give this quarter.",
      audience: "a busy client who values directness",
      format: "Subject line + email body",
      tone: "warm, respectful, confident",
      constraints: "Under 120 words. No apologising more than once.",
    },
  },
  {
    name: "Image",
    emoji: "🎨",
    state: {
      task: "Generate an image of a cozy reading nook by a rainy window",
      context: "Used as a blog header",
      format: "Aspect ratio 16:9, leave empty space on the left for the title",
      tone: "cozy, nostalgic mood",
      constraints: "Soft warm lamp light, muted teal and amber palette, photorealistic, shallow depth of field. No text, no people.",
    },
  },
  {
    name: "Bug fix",
    emoji: "🐛",
    state: {
      role: "a senior React developer",
      task: "Find the root cause of the bug and give the smallest possible fix",
      context: "Expected: clicking 'Save' adds the item to the list. Actual: nothing happens and the console shows 'TypeError: items is undefined'. [paste code here]",
      format: "1) Root cause in 2 sentences 2) Fixed code as a diff 3) How to test it",
      constraints: "Don't refactor or rename anything unrelated.",
    },
  },
  {
    name: "Research",
    emoji: "🔎",
    state: {
      role: "a careful research analyst",
      task: "Search the web and compare the 3 best budget noise-cancelling headphones available now",
      context: "I commute by train and my budget is under $150.",
      format: "Comparison table (price, battery, comfort, ANC quality) then a one-paragraph recommendation",
      constraints: "Only sources from the last 6 months. Prefer independent reviews over store pages.",
      sources: true,
      honest: true,
    },
  },
  {
    name: "Learn",
    emoji: "📚",
    state: {
      role: "a patient tutor",
      task: "Teach me how compound interest works",
      context: "I'm a complete beginner and I learn best with real-world examples.",
      format: "Short explanation, then one worked example, then 3 quiz questions",
      tone: "friendly and encouraging",
      constraints: "No jargon without explaining it first.",
      askFirst: true,
    },
  },
];

const field =
  "w-full rounded-xl border border-white/10 bg-ink/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-emerald-400/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/20";

function Label({ children, hint }: { children: React.ReactNode; hint?: string }) {
  return (
    <span className="mb-1.5 flex items-baseline justify-between gap-2 text-xs font-semibold text-slate-200">
      {children}
      {hint && <span className="font-normal text-slate-500">{hint}</span>}
    </span>
  );
}

export function Builder() {
  const [s, setS] = useState<State>(empty);
  const set = <K extends keyof State>(k: K, v: State[K]) => setS((p) => ({ ...p, [k]: v }));

  const prompt = useMemo(() => {
    const lines: string[] = [];
    const sent = (x: string) => x.trim().replace(/\s+$/, "");
    if (s.role.trim()) lines.push(`Act as ${sent(s.role)}.`);
    if (s.task.trim()) lines.push(`${sent(s.task)}.`.replace(/\.\.$/, "."));
    if (s.context.trim()) lines.push(`\nContext: ${sent(s.context)}`);
    if (s.audience.trim()) lines.push(`Audience: ${sent(s.audience)}`);
    if (s.tone.trim()) lines.push(`Tone: ${sent(s.tone)}`);
    if (s.format.trim()) lines.push(`\nOutput format: ${sent(s.format)}`);
    if (s.constraints.trim()) lines.push(`Constraints: ${sent(s.constraints)}`);
    if (s.example.trim()) lines.push(`\nExample of what good looks like:\n${s.example.trim()}`);
    const extras: string[] = [];
    if (s.stepByStep) extras.push("Think through the problem step by step before giving the final answer.");
    if (s.sources) extras.push("Use web search and cite a source for every key claim, with links and dates.");
    if (s.honest) extras.push("If you're unsure or lack information, say so instead of guessing.");
    if (s.askFirst) extras.push("Before answering, ask me up to 5 clarifying questions and wait for my replies.");
    if (extras.length) lines.push("\n" + extras.join(" "));
    return lines.join("\n").trim();
  }, [s]);

  const filled = [s.role, s.task, s.context, s.audience, s.format, s.tone, s.constraints, s.example].filter((x) => x.trim()).length;
  const score = Math.round((filled / 8) * 100);
  const verdict = !s.task.trim()
    ? "Start with a task: what should the AI do?"
    : filled < 3
      ? "Understandable, but the AI will have to guess a lot."
      : filled < 5
        ? "Good. Adding context or a format will sharpen it."
        : "Excellent. This is clear and hard to misread.";

  const loadPreset = (p: Partial<State>) => setS({ ...empty, ...p });

  return (
    <section id="builder" className="scroll-mt-20 border-t border-white/8 bg-panel/40">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">Prompt Builder</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Fill the blanks. Get a prompt AI understands.</h2>
          <p className="mt-3 text-slate-400">
            No need to memorise anything. Answer the questions on the left, and the structured prompt on the right writes itself.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-500">Start from:</span>
          {presets.map((p) => (
            <button
              key={p.name}
              onClick={() => loadPreset(p.state)}
              className="rounded-full bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 ring-1 ring-white/10 transition hover:bg-white/10"
            >
              <span aria-hidden className="mr-1">{p.emoji}</span>
              {p.name}
            </button>
          ))}
          <button onClick={() => setS(empty)} className="rounded-full px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-white">
            Clear all
          </button>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4 rounded-3xl border border-white/8 bg-ink/60 p-5 sm:p-6">
            <label className="block">
              <Label hint="Who should it be?">Role</Label>
              <input className={field} value={s.role} onChange={(e) => set("role", e.target.value)} placeholder="a friendly travel planner" />
            </label>
            <label className="block">
              <Label hint="Required · start with a verb">Task</Label>
              <textarea rows={2} className={field} value={s.task} onChange={(e) => set("task", e.target.value)} placeholder="Plan a 3-day trip to Kyoto" />
            </label>
            <label className="block">
              <Label hint="Things it can't guess">Context</Label>
              <textarea rows={2} className={field} value={s.context} onChange={(e) => set("context", e.target.value)} placeholder="Two adults, November, mid-range budget, love food" />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <Label>Audience</Label>
                <input className={field} value={s.audience} onChange={(e) => set("audience", e.target.value)} placeholder="a complete beginner" />
              </label>
              <label className="block">
                <Label>Tone</Label>
                <input className={field} value={s.tone} onChange={(e) => set("tone", e.target.value)} placeholder="warm, concise" />
              </label>
            </div>
            <label className="block">
              <Label hint="table, bullets, JSON…">Output format</Label>
              <input className={field} value={s.format} onChange={(e) => set("format", e.target.value)} placeholder="Day-by-day table: Morning / Afternoon / Evening" />
            </label>
            <label className="block">
              <Label hint="length, must / must not">Constraints</Label>
              <input className={field} value={s.constraints} onChange={(e) => set("constraints", e.target.value)} placeholder="Max 2 attractions per day. Under 300 words." />
            </label>
            <label className="block">
              <Label hint="optional">Example of good output</Label>
              <textarea rows={2} className={field} value={s.example} onChange={(e) => set("example", e.target.value)} placeholder="Day 1 Morning: Fushimi Inari at sunrise…" />
            </label>

            <fieldset>
              <legend className="mb-2 text-xs font-semibold text-slate-200">Power-ups</legend>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ["askFirst", "❓ Ask me questions first"],
                    ["stepByStep", "🪜 Think step by step"],
                    ["sources", "🔗 Search + cite sources"],
                    ["honest", "🙋 Say if unsure"],
                  ] as const
                ).map(([k, label]) => (
                  <button
                    type="button"
                    key={k}
                    onClick={() => set(k, !s[k])}
                    aria-pressed={s[k]}
                    className={cn(
                      "rounded-full px-3 py-1.5 text-xs font-medium ring-1 transition",
                      s[k] ? "bg-emerald-400/15 text-emerald-200 ring-emerald-400/50" : "bg-white/5 text-slate-300 ring-white/10 hover:bg-white/10",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
          </form>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="overflow-hidden rounded-3xl border border-emerald-400/25 bg-ink/80 shadow-2xl shadow-emerald-500/5">
              <div className="flex items-center justify-between border-b border-white/8 px-5 py-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-emerald-300">Your prompt</span>
                <CopyButton text={prompt} label="Copy prompt" />
              </div>
              <pre className="min-h-56 whitespace-pre-wrap break-words p-5 font-mono text-[13px] leading-relaxed text-slate-100">
                {prompt || <span className="text-slate-600">Your prompt will appear here as you type…</span>}
              </pre>
              <div className="border-t border-white/8 px-5 py-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-300">Clarity score</span>
                  <span className="font-mono text-emerald-300">{score}%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={score} aria-valuemin={0} aria-valuemax={100}>
                  <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-500" style={{ width: `${score}%` }} />
                </div>
                <p className="mt-2.5 text-xs text-slate-400">{verdict}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
