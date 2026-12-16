import { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Topics } from "./components/Topics";
import { Formula } from "./components/Formula";
import { Glossary, type CategoryFilter } from "./components/Glossary";
import { Translator } from "./components/Translator";
import { Builder } from "./components/Builder";
import { AboutMe } from "./components/AboutMe";
import { Footer } from "./components/Footer";
import { useFavorites } from "./utils/hooks";
import type { TabId } from "./nav";

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [tab, setTab] = useState<TabId>("home");
  const fav = useFavorites();

  return (
    <div className="min-h-screen bg-ink text-slate-200">
      <Header active={tab} onNav={setTab} savedCount={fav.ids.length} />
      <main key={tab} className="animate-fade-up">
        {tab === "home" && (
          <Hero
            onSearch={(q) => {
              setQuery(q);
              setCategory("all");
              setTab("glossary");
            }}
            onNav={setTab}
          />
        )}
        {tab === "topics" && (
          <Topics
            onPick={(c) => {
              setCategory(c);
              setQuery("");
              setTab("glossary");
            }}
          />
        )}
        {tab === "formula" && <Formula />}
        {tab === "glossary" && (
          <Glossary
            query={query}
            setQuery={setQuery}
            category={category}
            setCategory={setCategory}
            savedIds={fav.ids}
            onToggleSave={fav.toggle}
          />
        )}
        {tab === "translator" && <Translator />}
        {tab === "builder" && <Builder />}
        {tab === "about" && <AboutMe />}
      </main>
      <Footer onNav={setTab} />
    </div>
  );
}
