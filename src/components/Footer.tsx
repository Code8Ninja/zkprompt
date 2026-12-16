import { Logo } from "./Header";
import type { TabId } from "../nav";

const explore: Array<[TabId, string]> = [
  ["topics", "Topics"],
  ["formula", "The Formula"],
  ["glossary", "Glossary"],
  ["translator", "Translator"],
  ["builder", "Prompt Builder"],
  ["about", "About me"],
];

export function Footer({ onNav }: { onNav: (t: TabId) => void }) {
  return (
    <footer className="border-t border-white/8">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <Logo size="lg" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              <span className="font-semibold text-slate-200">zk</span> = zero knowledge required. A free reference that lowers the
              barrier between people and AI: learn the words AI understands, and communication becomes effortless.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6 text-sm">
            <div>
              <p className="font-semibold text-white">Explore</p>
              <ul className="mt-3 space-y-2 text-slate-400">
                {explore.map(([id, l]) => (
                  <li key={id}>
                    <button
                      onClick={() => {
                        onNav(id);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="hover:text-white"
                    >
                      {l}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-semibold text-white">Remember</p>
              <ul className="mt-3 space-y-2 text-slate-400">
                <li>AI can be wrong. Verify what matters.</li>
                <li>Never share passwords or secrets.</li>
                <li>Use other people's faces & voices only with consent.</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/8 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} zkPrompt · Communicate with AI, without barriers.</p>
          <p>Tool names and features evolve quickly; the concepts here stay useful.</p>
        </div>
      </div>
    </footer>
  );
}
