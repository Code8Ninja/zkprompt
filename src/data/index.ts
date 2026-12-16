import type { CategoryId, RawTerm, Term } from "./types";
import { core, chat, reasoning, writing, creative } from "./terms-core";
import { image, video, audio } from "./terms-media";
import { search, code, data } from "./terms-work";
import { agents, safety } from "./terms-agents";

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const groups: Record<CategoryId, RawTerm[]> = {
  core,
  chat,
  reasoning,
  writing,
  creative,
  image,
  video,
  audio,
  search,
  code,
  data,
  agents,
  safety,
};

export const terms: Term[] = (Object.keys(groups) as CategoryId[]).flatMap((category) =>
  groups[category].map((t) => ({ ...t, category, id: `${category}-${slug(t.term)}` })),
);

export { categories, categoryMap } from "./categories";
export type { Term, CategoryId, Level, Category } from "./types";
