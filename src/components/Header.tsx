import { TABS, type TabId } from "../nav";

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <span className={`inline-flex items-center gap-2 font-bold tracking-tight ${size === "lg" ? "text-2xl" : "text-lg"}`}>
      <span
        className={`inline-flex items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-500 font-mono text-slate-950 shadow-lg shadow-emerald-500/20 ${
          size === "lg" ? "h-9 w-9 text-base" : "h-7 w-7 text-xs"
        }`}
      >
        zk
      </span>
      <span className="text-white">
        zk<span className="text-gradient">Prompt</span>
      </span>
    </span>
  );
}

export function Header({
  active,
  onNav,
  savedCount,
}: {
  active: TabId;
  onNav: (t: TabId) => void;
  savedCount: number;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-ink/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <button
          onClick={() => {
            onNav("home");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          aria-label="zkPrompt home"
          className="shrink-0"
        >
          <Logo />
        </button>
        <nav className="no-scrollbar -mx-1 flex items-center gap-0.5 overflow-x-auto" aria-label="Sections">
          {TABS.filter((t) => t.id !== "home").map((t) => (
            <button
              key={t.id}
              onClick={() => {
                onNav(t.id);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              aria-current={active === t.id ? "page" : undefined}
              className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                active === t.id
                  ? "bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/30"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>
        <button
          onClick={() => {
            onNav("glossary");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="hidden shrink-0 items-center gap-1.5 rounded-lg bg-amber-400/10 px-3 py-1.5 text-xs font-medium text-amber-200 ring-1 ring-amber-400/25 transition hover:bg-amber-400/20 md:inline-flex"
          aria-label={`${savedCount} saved terms`}
        >
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></svg>
          {savedCount} saved
        </button>
      </div>
    </header>
  );
}
