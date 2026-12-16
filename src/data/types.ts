export type Level = "Beginner" | "Intermediate" | "Advanced";

export type CategoryId =
  | "core"
  | "chat"
  | "reasoning"
  | "writing"
  | "creative"
  | "image"
  | "video"
  | "audio"
  | "search"
  | "code"
  | "data"
  | "agents"
  | "safety";

export interface RawTerm {
  term: string;
  level: Level;
  /** other words people use for the same thing — helps search */
  aka?: string[];
  /** one-line plain-language meaning */
  short: string;
  /** why it matters / how the AI interprets it */
  explain: string;
  /** a copy-ready example of using the term */
  example: string;
  /** a pro tip */
  tip?: string;
  /** a common mistake */
  avoid?: string;
}

export interface Term extends RawTerm {
  id: string;
  category: CategoryId;
}

export interface Category {
  id: CategoryId;
  name: string;
  emoji: string;
  blurb: string;
  /** static tailwind classes (must be literal strings so Tailwind can see them) */
  text: string;
  badge: string;
  active: string;
  glow: string;
}
