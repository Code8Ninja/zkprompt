export type TabId = "home" | "topics" | "formula" | "glossary" | "translator" | "builder" | "about";

export const TABS: Array<{ id: TabId; label: string }> = [
  { id: "home", label: "Home" },
  { id: "topics", label: "Topics" },
  { id: "formula", label: "The Formula" },
  { id: "glossary", label: "Glossary" },
  { id: "translator", label: "Translator" },
  { id: "builder", label: "Builder" },
  { id: "about", label: "About me" },
];
