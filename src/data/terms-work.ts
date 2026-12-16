import type { RawTerm } from "./types";

export const search: RawTerm[] = [
  {
    term: "Web Search / Browse",
    level: "Beginner",
    aka: ["search the internet", "look it up", "google it", "online"],
    short: "Letting the AI fetch live information from the internet.",
    explain:
      "Without browsing, the AI answers from memory (training data). With it, it can read current pages. You often need to say 'search the web' or switch the feature on.",
    example: "Search the web for today's weather forecast in Jakarta and give me a one-line summary.",
    tip: "For anything that can change (prices, news, versions, laws), always request a live search.",
  },
  {
    term: "Recency / Date Range",
    level: "Beginner",
    aka: ["latest", "newest", "as of today", "in 2026", "past week"],
    short: "Tell the AI how fresh the info must be.",
    explain:
      "'Latest' is vague. A concrete time window forces better filtering and helps you spot outdated pages.",
    example: "Only use sources from the last 3 months. Show the publication date next to each source.",
  },
  {
    term: "Cite Sources",
    level: "Beginner",
    aka: ["citations", "links", "references", "where did you get that"],
    short: "Ask for the links or names behind each claim.",
    explain:
      "Citations let you verify. Request one source per important claim and check the links yourself. AI can misquote or occasionally invent a source.",
    example: "Answer with inline numbered citations [1], [2] and list the full URLs at the end.",
    avoid: "Asking for citations when web search is off. The AI may fabricate them.",
  },
  {
    term: "Primary vs. Secondary Sources",
    level: "Intermediate",
    aka: ["official source", "original source", "authoritative", "reliable"],
    short: "Original documents versus articles about them.",
    explain:
      "Primary: law text, company filings, research papers, official docs. Secondary: news, blogs, summaries. Preferring primary sources reduces errors.",
    example: "Prefer official government websites and peer-reviewed papers. Avoid blogs and forums unless nothing else exists.",
  },
  {
    term: "Site Restriction",
    level: "Intermediate",
    aka: ["site:", "only from this website", "domain", "exclude"],
    short: "Limiting search to chosen websites.",
    explain:
      "Name the domains you trust, or ones to exclude. Works as plain words and with the search operator 'site:'.",
    example: "Search only on who.int and cdc.gov for guidance on travel vaccines.",
  },
  {
    term: "Search Operators / Boolean",
    level: "Advanced",
    aka: ["AND OR NOT", "quotes", "exact phrase", "minus", "filetype:"],
    short: "Special symbols that refine search queries.",
    explain:
      "\"exact phrase\", -exclude, OR, site:, filetype:pdf. You can ask the AI to use them for you.",
    example: "Find PDF reports: \"remote work productivity\" filetype:pdf -blog 2024..2026",
  },
  {
    term: "Deep Research",
    level: "Intermediate",
    aka: ["research mode", "long report", "comprehensive", "investigate"],
    short: "A mode where the AI searches many sources over minutes and writes a report.",
    explain:
      "Best for broad questions where you want a sourced overview. Give the scope, what decision it supports and the format of the final report.",
    example: "Deep research: compare electric scooters under $800 sold in Europe. Output: summary, comparison table, risks, and a ranked recommendation with sources.",
    tip: "Write a detailed brief; the AI works unattended and can't ask many questions.",
  },
  {
    term: "Fact-check",
    level: "Beginner",
    aka: ["verify claim", "is this true", "debunk", "check"],
    short: "Test whether a statement is true.",
    explain:
      "Quote the claim exactly and ask for evidence for AND against, with sources and dates.",
    example: "Fact-check this claim: 'Drinking lemon water cures colds.' Give evidence for and against and a verdict: True / False / Mixed.",
  },
  {
    term: "Cross-check Sources",
    level: "Intermediate",
    aka: ["compare sources", "do sources agree", "triangulate", "consensus"],
    short: "Compare what different sources say.",
    explain:
      "Great for contested topics. Ask where they agree, where they conflict and why.",
    example: "Find 4 independent sources about this topic. Show where they agree and where they disagree.",
  },
  {
    term: "Summarize a URL / Page",
    level: "Beginner",
    aka: ["read this link", "open this page", "summarize website"],
    short: "Have the AI read a specific page.",
    explain:
      "Paste the full link. Some pages block bots or need login; then copy and paste the text yourself.",
    example: "Read https://example.com/article and give me the 5 key claims and who is making them.",
  },
  {
    term: "Local & Location",
    level: "Beginner",
    aka: ["near me", "in my city", "local results", "region"],
    short: "Tell the AI where you are.",
    explain:
      "'Near me' only works if location is shared. Name the city and country, plus the currency and units you use.",
    example: "Best-rated vegetarian restaurants in Yogyakarta open after 9pm, price in IDR.",
  },
  {
    term: "Bias & Perspective Check",
    level: "Advanced",
    aka: ["political bias", "both sides", "conflict of interest", "sponsored"],
    short: "Spot slants and incentives in sources.",
    explain:
      "Ask who published the source, how they benefit, and what viewpoints are missing.",
    example: "For each source, note who runs it, any commercial interest, and what the opposing view would say.",
  },
  {
    term: "Comparison Shopping",
    level: "Beginner",
    aka: ["best product", "buying guide", "price comparison", "reviews"],
    short: "Find and compare products with live data.",
    explain:
      "Give budget, must-haves, deal-breakers and where you buy. Ask for specifications and recent reviews.",
    example: "Find 3 laptops under $900 with 16GB RAM and 8h+ battery. Table: price, specs, pros, cons, review score, link.",
  },
];

export const code: RawTerm[] = [
  {
    term: "Tech Stack",
    level: "Beginner",
    aka: ["language", "framework", "tools", "React", "Python", "technology"],
    short: "The languages and tools the code should use.",
    explain:
      "Without a stack, the AI picks one, maybe not the one you use. State language, framework and version.",
    example: "Use React 19, TypeScript and Tailwind CSS v4. No other libraries.",
    tip: "Say the version. APIs change a lot between versions.",
  },
  {
    term: "Landing Page",
    level: "Beginner",
    aka: ["homepage", "one-page site", "marketing site", "portfolio"],
    short: "A single page that introduces and sells something.",
    explain:
      "List the sections in order and the brand feel. Typical: hero, features, social proof, pricing, FAQ, footer with CTA.",
    example: "Build a landing page for a plant-care app. Sections: hero with CTA, 3 features, testimonials, pricing, FAQ. Fresh, green, friendly.",
  },
  {
    term: "Wireframe / Layout",
    level: "Beginner",
    aka: ["sketch", "structure", "grid", "sidebar", "navbar", "header", "footer"],
    short: "The skeleton: what goes where on the page.",
    explain:
      "Describe regions: top navbar, left sidebar, 3-column card grid, sticky footer. Or upload a hand-drawn sketch.",
    example: "Layout: fixed top navbar, left sidebar with 5 links, main area with a 3-column card grid, footer with copyright.",
  },
  {
    term: "Responsive / Mobile-first",
    level: "Beginner",
    aka: ["mobile friendly", "adaptive", "breakpoints", "works on phone"],
    short: "A design that adapts to all screen sizes.",
    explain:
      "Mobile-first means designing for the small screen first, then enhancing for bigger ones. Say it, or the AI may only target desktop.",
    example: "Fully responsive, mobile-first. Menu collapses to a hamburger below 768px.",
  },
  {
    term: "Design System / Style Guide",
    level: "Intermediate",
    aka: ["design tokens", "brand colors", "typography", "theme", "UI kit"],
    short: "Your colours, fonts, spacing and component rules.",
    explain:
      "Providing exact tokens keeps everything consistent. Include hex colours, fonts, radius, shadows and tone.",
    example: "Primary #4F46E5, background #0B1020, font Inter, radius 12px, subtle shadows, generous whitespace.",
  },
  {
    term: "Component",
    level: "Beginner",
    aka: ["UI element", "button", "card", "modal", "widget", "navbar"],
    short: "A reusable piece of interface.",
    explain:
      "Describe a component's states and behaviour: default, hover, disabled, loading, error. It prevents half-finished UI.",
    example: "Create a Button component with variants primary/secondary/ghost, sizes sm/md/lg, and loading + disabled states.",
  },
  {
    term: "Accessibility (a11y)",
    level: "Intermediate",
    aka: ["a11y", "screen reader", "ARIA", "WCAG", "keyboard navigation", "contrast"],
    short: "Making the site usable by everyone.",
    explain:
      "Request semantic HTML, keyboard support, visible focus, alt text and sufficient colour contrast (WCAG AA).",
    example: "Make it WCAG AA accessible: semantic HTML, keyboard-navigable, visible focus rings, alt text.",
  },
  {
    term: "SEO & Performance",
    level: "Intermediate",
    aka: ["meta tags", "page speed", "Lighthouse", "Core Web Vitals", "lazy loading"],
    short: "Making a site findable and fast.",
    explain:
      "Ask for titles, meta descriptions, Open Graph tags, image optimisation and lazy loading.",
    example: "Add SEO meta tags and Open Graph tags. Lazy-load images below the fold. Aim for a Lighthouse score above 90.",
  },
  {
    term: "Bug Report (Expected vs Actual)",
    level: "Beginner",
    aka: ["it doesn't work", "broken", "error", "fix this", "not working"],
    short: "The best way to ask for a bug fix.",
    explain:
      "Say what you did, what you expected, what happened instead, plus the code and exact error. 'It doesn't work' gives the AI nothing to go on.",
    example: "Expected: clicking Save adds the item to the list. Actual: nothing happens and the console shows 'TypeError: items is undefined'. Code below.",
    tip: "Paste the full error message text, not a paraphrase.",
  },
  {
    term: "Stack Trace / Error Log",
    level: "Intermediate",
    aka: ["console error", "traceback", "exception", "log output"],
    short: "The technical message printed when code crashes.",
    explain:
      "It tells the AI exactly which file and line failed. Always include it along with the code around that line.",
    example: "Here's the traceback and the function it points to. Explain the root cause and give the smallest fix.",
  },
  {
    term: "Reproduction Steps",
    level: "Intermediate",
    aka: ["repro", "how to trigger", "steps to reproduce", "environment"],
    short: "Exact steps that cause the problem.",
    explain:
      "Include the browser/OS/versions and numbered steps. Helps the AI reason about where the fault is.",
    example: "1) Open /checkout 2) Apply code SAVE10 3) Change quantity to 0 → page crashes. Chrome 130, Next.js 15.",
  },
  {
    term: "Minimal Change / Diff",
    level: "Intermediate",
    aka: ["don't rewrite everything", "only change", "patch", "small fix"],
    short: "Request only the lines that need editing.",
    explain:
      "AI loves to rewrite whole files. Tell it to keep the structure and show only the changed parts.",
    example: "Fix only the validation bug. Don't rename anything or refactor. Show the changed lines as a diff.",
  },
  {
    term: "Refactor",
    level: "Intermediate",
    aka: ["clean up", "restructure", "improve code quality", "tidy"],
    short: "Improve code structure without changing what it does.",
    explain:
      "State the goal (readability, performance, fewer duplicates) and that behaviour must stay the same.",
    example: "Refactor this function for readability. Behaviour must stay identical. Explain each change in one line.",
  },
  {
    term: "Explain Code",
    level: "Beginner",
    aka: ["what does this do", "walk me through", "understand code", "comments"],
    short: "Have the AI teach you what code does.",
    explain:
      "State your level. Ask for a high-level summary first, then line-by-line for tricky parts.",
    example: "I'm new to JavaScript. Explain this code in plain words, then walk through it line by line.",
  },
  {
    term: "Code Review",
    level: "Intermediate",
    aka: ["review my code", "best practices", "security review", "audit"],
    short: "Have the AI inspect code for problems.",
    explain:
      "List what to look for: bugs, security, performance, readability. Ask for severity and a fix for each.",
    example: "Review this PR for bugs and security issues. Output a table: issue, severity, line, suggested fix.",
  },
  {
    term: "Unit Tests",
    level: "Intermediate",
    aka: ["testing", "test cases", "TDD", "coverage", "jest", "pytest"],
    short: "Small automatic checks for code.",
    explain:
      "Name the framework and ask for happy path, edge cases and error cases.",
    example: "Write Jest tests for this function: normal inputs, empty input, null, very large numbers, and invalid types.",
  },
  {
    term: "Edge Cases",
    level: "Intermediate",
    aka: ["corner cases", "what if", "unexpected input", "error handling"],
    short: "Unusual situations where code can fail.",
    explain:
      "Empty lists, huge numbers, bad input, no internet, double clicks. Ask the AI to think about them up front.",
    example: "List edge cases for this signup form and make sure the code handles them.",
  },
  {
    term: "API / Endpoint",
    level: "Intermediate",
    aka: ["REST", "backend", "request", "response", "JSON", "webhook", "GraphQL"],
    short: "How programs talk to each other over the internet.",
    explain:
      "Describe the endpoint URL, method (GET/POST), parameters, authentication and the response shape. Pasting the docs helps a lot.",
    example: "Write a function that calls GET /v1/weather?city=X with a Bearer token and returns {temp, description}. Handle 404 and rate limits.",
  },
  {
    term: "Database & SQL",
    level: "Intermediate",
    aka: ["query", "tables", "schema", "SELECT", "Postgres", "MySQL"],
    short: "Storing and querying data.",
    explain:
      "Paste the table schema. Say the dialect (Postgres, MySQL) and what question the query should answer.",
    example: "Schema: orders(id, user_id, total, created_at). PostgreSQL: monthly revenue for 2025, sorted by month.",
  },
  {
    term: "Environment Variables & Secrets",
    level: "Intermediate",
    aka: [".env", "API key", "config", "secrets", "token"],
    short: "Private settings kept out of your code.",
    explain:
      "Never paste real keys into prompts or code. Use placeholders and load real ones from .env on your machine.",
    example: "Use process.env.API_KEY. Show me what to put in .env.example but with fake values.",
    avoid: "Pasting passwords or live API keys into an AI chat.",
  },
  {
    term: "Deployment",
    level: "Intermediate",
    aka: ["host", "publish", "go live", "Vercel", "Netlify", "domain", "build"],
    short: "Putting your site on the internet.",
    explain:
      "Name your platform and tools. Ask for step-by-step commands and a pre-launch checklist.",
    example: "Give me steps to deploy this Vite React app to Netlify with a custom domain. List the build command and output folder.",
  },
  {
    term: "Regex",
    level: "Advanced",
    aka: ["regular expression", "pattern matching", "find and replace"],
    short: "A compact pattern language for matching text.",
    explain:
      "Give 3-5 examples of text that should match and text that should not. The AI will write and explain the pattern.",
    example: "Write a regex (JavaScript) that matches valid Indonesian phone numbers. Should match: 08123456789, +628123456789. Should not: 12345, 0812.",
  },
  {
    term: "Vibe Coding",
    level: "Beginner",
    aka: ["describe the app", "no-code with AI", "build me an app", "prototype"],
    short: "Building software by describing it in plain language and iterating.",
    explain:
      "Works best in small steps: get a working base, then add one feature at a time, testing between each. Keep a running spec.",
    example: "Step 1: a to-do list with add and delete, saved in localStorage. I'll test it, then we'll add filters.",
    tip: "Ask the AI to explain what it built; you'll learn while you ship.",
  },
];

export const data: RawTerm[] = [
  {
    term: "Document Summary",
    level: "Beginner",
    aka: ["PDF summary", "read this file", "upload document", "long text"],
    short: "Shorten a document while keeping what matters.",
    explain:
      "Upload the file and say who it's for and what you need to decide. Ask it to flag anything unclear or missing.",
    example: "Summarize this 40-page report for an executive: 5 key findings, 3 risks, and what decisions are needed.",
  },
  {
    term: "Extract / Pull Out",
    level: "Beginner",
    aka: ["find all", "get the fields", "scrape", "list every"],
    short: "Pick out specific pieces of information from text.",
    explain:
      "List exactly which fields to extract and what to do when a field is missing ('null').",
    example: "From the emails below extract: sender, date, amount, due date. If missing, write 'N/A'.",
  },
  {
    term: "Structured Output (JSON)",
    level: "Intermediate",
    aka: ["JSON", "schema", "machine readable", "YAML", "XML"],
    short: "Answer in a strict, program-readable format.",
    explain:
      "Give the exact keys and types. Say 'return only valid JSON, no explanation' if a program will read it.",
    example: "Return only JSON: {\"name\": string, \"price\": number, \"in_stock\": boolean} for each product in the text.",
  },
  {
    term: "Table Output",
    level: "Beginner",
    aka: ["spreadsheet", "columns", "markdown table", "CSV"],
    short: "Present information in rows and columns.",
    explain:
      "Name the columns and the sort order. Request CSV if you want to paste into Excel or Sheets.",
    example: "Give a table with columns: Task, Owner, Deadline, Status. Sort by deadline. Provide it as CSV too.",
  },
  {
    term: "Data Analysis",
    level: "Intermediate",
    aka: ["analyse spreadsheet", "insights", "trends", "statistics", "CSV file"],
    short: "Find patterns and answers in numbers.",
    explain:
      "Upload the file, describe the columns, and ask a precise question. Tools with code execution compute real numbers instead of guessing.",
    example: "Using the attached sales.csv, which product category had the highest growth rate in 2025? Show the calculation and a bar chart.",
    tip: "Ask the AI to show its code or formulas so you can verify the math.",
  },
  {
    term: "Chart / Visualization",
    level: "Intermediate",
    aka: ["graph", "plot", "dashboard", "bar chart", "line chart", "pie"],
    short: "Turn data into a picture.",
    explain:
      "Specify chart type, axes, grouping and title. Pick the type for the story: line for trends, bar for comparisons.",
    example: "Line chart: monthly revenue (y) by month (x), one line per region. Title: 'Revenue 2025'. Label the peak.",
  },
  {
    term: "Spreadsheet Formulas",
    level: "Intermediate",
    aka: ["Excel", "Google Sheets", "VLOOKUP", "XLOOKUP", "pivot", "macro"],
    short: "Get working formulas for Excel/Sheets.",
    explain:
      "Say the app, and describe the layout ('column A = names, B = scores').",
    example: "Google Sheets: in D2, if B2 is above 80 and C2 is 'Yes', show 'Pass', else 'Review'. Apply to all rows.",
  },
  {
    term: "Classification",
    level: "Intermediate",
    aka: ["categorize", "tag", "label", "sort into groups"],
    short: "Assigning each item to a category.",
    explain:
      "Define the categories and rules. Provide edge-case examples. Allow 'Other'.",
    example: "Classify each ticket as Billing, Bug, Feature request or Other. Output: ID, category, one-line reason.",
  },
  {
    term: "Sentiment Analysis",
    level: "Intermediate",
    aka: ["positive negative", "emotion detection", "review analysis", "tone detection"],
    short: "Detect whether text is positive, negative or neutral.",
    explain:
      "Add the nuance you want: intensity, topics, sarcasm. Ask for the quote that justifies each label.",
    example: "For each review give sentiment (positive/neutral/negative), the main topic, and the key phrase.",
  },
  {
    term: "RAG (Retrieval-Augmented)",
    level: "Advanced",
    aka: ["chat with documents", "knowledge base", "search your files", "vector search"],
    short: "AI that first finds relevant passages in your documents, then answers.",
    explain:
      "Lets AI use big private libraries (manuals, wikis). Quality depends on good questions and good documents. Ask for the source passage with each answer.",
    example: "Using only the company handbook, how many vacation days do new employees get? Quote the policy section.",
  },
  {
    term: "OCR (Read Text from Images)",
    level: "Beginner",
    aka: ["scan", "read screenshot", "photo of document", "handwriting", "receipt"],
    short: "Extract written text from a picture or scan.",
    explain:
      "Use clear, straight, well-lit photos. Tell the AI what kind of document it is and what structure you want back.",
    example: "Read this receipt photo. Return: store, date, each item with price, total. Flag anything you can't read clearly.",
  },
  {
    term: "Compare Documents",
    level: "Intermediate",
    aka: ["diff", "what changed", "version comparison", "contract changes"],
    short: "Find differences between two texts.",
    explain:
      "Label the versions and state what kinds of changes matter (numbers, dates, obligations).",
    example: "Compare Contract A and Contract B. List every change in price, term, liability and cancellation, in a table.",
  },
  {
    term: "Data Cleaning",
    level: "Intermediate",
    aka: ["fix messy data", "deduplicate", "standardize", "normalize", "format dates"],
    short: "Fix inconsistent or messy data.",
    explain:
      "Describe the target format and rules for conflicts. Ask it to list what it changed.",
    example: "Standardize these dates to YYYY-MM-DD, fix capitalization of names, remove duplicate emails. List what you changed.",
  },
];
