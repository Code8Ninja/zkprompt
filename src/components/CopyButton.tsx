import { useState } from "react";
import { cn } from "../utils/cn";
import { copyText } from "../utils/hooks";

export function CopyButton({
  text,
  label = "Copy",
  className,
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const [done, setDone] = useState(false);

  const onCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (await copyText(text)) {
      setDone(true);
      setTimeout(() => setDone(false), 1600);
    }
  };

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-live="polite"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium ring-1 transition",
        done
          ? "bg-emerald-400/15 text-emerald-300 ring-emerald-400/40"
          : "bg-white/5 text-slate-300 ring-white/10 hover:bg-white/10 hover:text-white",
        className,
      )}
    >
      {done ? (
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      ) : (
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      )}
      {done ? "Copied" : label}
    </button>
  );
}
