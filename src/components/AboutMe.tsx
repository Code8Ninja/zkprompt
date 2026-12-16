import { useState } from "react";
import { cn } from "../utils/cn";

/** Public avatar CDN URL (numeric id only — no personal handle embedded). */
const AVATAR_URL = "https://avatars.githubusercontent.com/u/23401264?v=4";

const focus = [
  "Building and testing Solana applications on Devnet",
  "Exploring prediction markets, AMMs, and on-chain trading experiences",
  "Learning through hands-on work with Rust and Anchor",
  "Prototyping security, privacy, and post-quantum recovery ideas",
  "Improving developer documentation, demos, and testing workflows",
];

const toolkit = [
  { icon: "☀️", title: "Solana development", desc: "Devnet, wallets, SPL tokens, on-chain application prototypes" },
  { icon: "🦀", title: "Programs", desc: "Rust and Anchor through hands-on project work" },
  { icon: "🟦", title: "Application development", desc: "TypeScript, JavaScript, Next.js, APIs, responsive interfaces" },
  { icon: "📈", title: "On-chain markets", desc: "Prediction markets, YES/NO positions, AMM mechanics, liquidity and market lifecycle" },
  { icon: "🔐", title: "Security research", desc: "Wallet security, privacy-pool concepts, shielded execution, post-quantum recovery experiments" },
  { icon: "🧪", title: "Testing & delivery", desc: "Devnet testing, manual QA, reproducible bug reports, documentation" },
  { icon: "📊", title: "Trading & data", desc: "MetaTrader 4/5, MQL4/5, Python, pandas, XAUUSD and market research" },
  { icon: "🧰", title: "Developer workflow", desc: "Git, automation, debugging and deployment" },
];

const projects = [
  {
    icon: "🛡️",
    name: "Lifeline",
    desc: "A Solana post-quantum recovery-key prototype exploring how an account could register additional recovery keys, covering Falcon-512, ML-DSA-44 and SLH-DSA-128s.",
    status: "Experimental prototype",
    link: "https://lifeline-pq.vercel.app/",
    linkLabel: "Live demo",
  },
  {
    icon: "🏛️",
    name: "Mock Treasury",
    desc: "A Devnet prediction-market demo with read-only market discovery, YES/NO trading, pair redemption, liquidity controls and market creation.",
    status: "Devnet demo",
    link: "https://mock-treasury.vercel.app/",
    linkLabel: "Live demo",
  },
  {
    icon: "📈",
    name: "Sovereign Predict",
    desc: "A discovery-to-execution terminal combining prediction-market interactions, trading research and risk tools.",
    status: "Devnet & simulated modes",
  },
  {
    icon: "🔐",
    name: "Sovereign Shield",
    desc: "Research scaffold exploring zero-knowledge privacy pools and shielded cross-program execution on Solana.",
    status: "Design & engineering stage",
  },
  {
    icon: "🧮",
    name: "pm-AMM on Solana",
    desc: "A fork-based exploration of dynamic AMM mechanics for prediction markets.",
    status: "Open-source study",
  },
  {
    icon: "🐯",
    name: "TIGER Web3 Security Lab",
    desc: "Web3 security learning materials and hands-on testing experiments.",
    status: "Learning & research",
  },
];

export function AboutMe() {
  const [imgOk, setImgOk] = useState(true);

  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">About me</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Hi, I'm Faiz Suhaimi 👋</h2>
        <p className="mt-3 text-slate-400">
          A Malaysia-based independent developer and researcher building and exploring applications on Solana.
        </p>
      </div>

      {/* Profile card */}
      <div className="relative mt-10 overflow-hidden rounded-3xl border border-white/10 bg-panel/80">
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-emerald-500/15 blur-[100px]" aria-hidden />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-violet-500/15 blur-[100px]" aria-hidden />
        <div className="relative flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
          {imgOk ? (
            <img
              src={AVATAR_URL}
              alt="Portrait of Faiz Suhaimi"
              onError={() => setImgOk(false)}
              className="h-28 w-28 shrink-0 rounded-2xl object-cover ring-2 ring-white/15 shadow-xl shadow-black/40"
            />
          ) : (
            <div
              aria-label="Portrait of Faiz Suhaimi"
              className="flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 text-5xl shadow-xl shadow-black/40"
            >
              🐯
            </div>
          )}
          <div className="min-w-0">
            <h3 className="text-2xl font-bold text-white">Faiz Suhaimi</h3>
            <p className="mt-1 text-sm font-medium text-emerald-300">
              Solana Developer · On-Chain Markets · Web3 Security
            </p>
            <p className="mt-1 text-sm text-slate-400">Malaysia 🇲🇾 · Build on Solana · Test on Devnet · Ship with Clarity</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Solana", "Rust", "TypeScript", "Web3 Security"].map((s) => (
                <span key={s} className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-slate-300 ring-1 ring-white/10">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="relative border-t border-white/8 px-6 py-5 sm:px-8">
          <p className="text-[15px] italic leading-relaxed text-slate-300">
            “Build on Solana. Test assumptions. Make the result understandable.”
          </p>
        </div>
      </div>

      {/* Bio */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/8 bg-ink/60 p-6">
          <h3 className="text-lg font-semibold text-white">What I do</h3>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-400">
            <p>
              I'm especially interested in how on-chain programs and well-designed interfaces can make markets easier to
              understand and use. Recent work includes Devnet prediction-market prototypes, dynamic AMM experiments, and
              security-focused research around privacy and post-quantum recovery concepts.
            </p>
            <p>
              Before focusing more deeply on Solana and Web3, I worked on XAUUSD trading automation, MetaTrader tools,
              Python research, and software QA — a healthcare background shaped how I work: document carefully, question
              assumptions, and explain important information clearly.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-white/8 bg-ink/60 p-6">
          <h3 className="text-lg font-semibold text-white">Current focus</h3>
          <ul className="mt-3 space-y-2.5">
            {focus.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-400">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Toolkit */}
      <div className="mt-12">
        <h3 className="text-2xl font-bold tracking-tight text-white">Solana & Web3 toolkit</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {toolkit.map((t) => (
            <div key={t.title} className="rounded-2xl border border-white/8 bg-panel/70 p-5 transition hover:border-emerald-400/30">
              <span className="text-2xl" aria-hidden>{t.icon}</span>
              <h4 className="mt-3 font-semibold text-white">{t.title}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{t.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-slate-500">
          Areas I work on and explore — not a claim of expertise in every listed technology.
        </p>
      </div>

      {/* Projects */}
      <div className="mt-12">
        <h3 className="text-2xl font-bold tracking-tight text-white">Featured projects</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <div key={p.name} className="flex flex-col rounded-2xl border border-white/8 bg-ink/60 p-5">
              <div className="flex items-start justify-between gap-3">
                <h4 className="font-semibold text-white">
                  <span aria-hidden>{p.icon}</span> {p.name}
                </h4>
                <span className="shrink-0 rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-medium text-slate-400 ring-1 ring-white/10">
                  {p.status}
                </span>
              </div>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{p.desc}</p>
              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-300 hover:text-emerald-200"
                >
                  {p.linkLabel} →
                </a>
              )}
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-slate-500">
          Network note: projects described as Devnet are test-network prototypes, not production or mainnet financial products.
        </p>
      </div>

      {/* Links */}
      <div className={cn("mt-12 rounded-2xl border border-white/10 bg-panel/70 p-6")}>
        <h3 className="text-lg font-semibold text-white">Elsewhere</h3>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href="https://www.linkedin.com/in/faizsuhaimi36/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-white/5 px-4 py-2 text-sm font-medium text-slate-300 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white"
          >
            LinkedIn ↗
          </a>
          <a
            href="https://profiles.cyfrin.io/u/faizsuhaimi/achievements"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-white/5 px-4 py-2 text-sm font-medium text-slate-300 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white"
          >
            Cyfrin Achievements ↗
          </a>
          <a
            href="https://lifeline-pq.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-300 ring-1 ring-emerald-400/30 transition hover:bg-emerald-400/20"
          >
            Lifeline demo ↗
          </a>
        </div>
      </div>
    </section>
  );
}
