import type { RawTerm } from "./types";

export const core: RawTerm[] = [
  {
    term: "Prompt",
    level: "Beginner",
    aka: ["input", "query", "instruction", "message"],
    short: "Whatever you type, say or upload to the AI.",
    explain:
      "A prompt is the full input the model receives. It can be a question, a command, a document, an image or all of them together. The model has no access to your thoughts, so only what is in the prompt (plus earlier messages) exists for it.",
    example: "Explain how a bill becomes law in the US, in 5 short bullet points for a high-school student.",
    tip: "Treat the prompt as a brief for a smart new colleague who knows nothing about your situation.",
    avoid: "Assuming the AI 'knows what you mean'. Missing context is the #1 cause of weak answers.",
  },
  {
    term: "Model",
    level: "Beginner",
    aka: ["LLM", "large language model", "AI engine"],
    short: "The trained AI 'brain' that produces the answer.",
    explain:
      "Different models have different strengths: some are fast and cheap, some reason deeply, some see images, some only handle text. Choosing the right model is part of communicating well.",
    example: "Use the fast model for quick rewrites and the reasoning model for this tax-planning question.",
    tip: "If an answer feels shallow, try a stronger or 'thinking' model before rewriting your prompt ten times.",
  },
  {
    term: "Token",
    level: "Beginner",
    aka: ["tokens", "word pieces"],
    short: "The small chunk of text (roughly ¾ of a word) that AI actually reads and writes.",
    explain:
      "Models do not read letters or whole words; they read tokens. Limits, speed and price are all counted in tokens. In English 1,000 tokens is about 750 words; other languages often need more tokens per word.",
    example: "Keep the answer under 300 words.",
    tip: "Ask for length in words, sentences or bullets. Models follow those better than token counts.",
  },
  {
    term: "Context Window",
    level: "Beginner",
    aka: ["context length", "memory limit", "context"],
    short: "How much text the AI can 'see' at once: your prompt, the chat history and its reply.",
    explain:
      "Once a conversation grows beyond the window, older parts are dropped or compressed and the AI may forget early instructions. Long chats drift for this reason.",
    example: "Here is a summary of everything we decided so far: [...]. Continue from this point.",
    tip: "In long chats, periodically ask for a summary and start a fresh chat with it pasted in.",
    avoid: "Repeating 'as I said 50 messages ago'. The model may literally not see it anymore.",
  },
  {
    term: "System Prompt",
    level: "Intermediate",
    aka: ["custom instructions", "developer message", "pre-prompt", "persona setup"],
    short: "Hidden or pinned instructions that set the AI's permanent behaviour.",
    explain:
      "A system prompt sits above the conversation and tells the AI who it is, what rules it follows and how to answer. Apps use it for personality; you can use 'Custom Instructions' or 'Project instructions' for the same effect.",
    example: "You are a patient math tutor. Never give the final answer first; guide me with questions. Reply in simple English.",
    tip: "Put rules that should always apply into the system prompt, and one-off tasks into normal messages.",
  },
  {
    term: "Temperature",
    level: "Intermediate",
    aka: ["creativity setting", "randomness", "top-p"],
    short: "A dial from precise and repeatable (low) to varied and surprising (high).",
    explain:
      "Low temperature makes the model choose the most likely words, ideal for facts, code and data. High temperature makes it explore, ideal for brainstorming and fiction. When you cannot change the dial, you can steer with words.",
    example: "Give me 15 wild, unconventional name ideas for a coffee shop. Avoid anything generic.",
    tip: "No settings menu? Say 'be conservative and exact' or 'be bold and experimental'.",
  },
  {
    term: "Hallucination",
    level: "Beginner",
    aka: ["making things up", "confabulation", "false facts"],
    short: "When AI states something wrong or invented, with full confidence.",
    explain:
      "A language model predicts plausible text; it does not look facts up unless it has a search tool. It can invent quotes, links, statistics and sources that look real. Hallucination risk rises with obscure topics, exact numbers and requests for citations without web access.",
    example: "If you are not sure, say 'I'm not sure'. Do not guess names, numbers or links.",
    tip: "Give the AI permission to say 'I don't know'. It reduces fabricated answers a lot.",
    avoid: "Trusting a citation, URL or statistic you have not clicked and verified.",
  },
  {
    term: "Knowledge Cutoff",
    level: "Beginner",
    aka: ["training cutoff", "training date", "outdated info"],
    short: "The date after which the model has learned nothing.",
    explain:
      "Models are trained on data up to a point in time. Anything newer (news, prices, versions, releases) is unknown unless the AI can browse the web or you paste it in.",
    example: "Use web search for anything after your training data. Tell me today's date you assume.",
    tip: "For anything 'latest', 'current' or 'today', turn on web search or paste the source.",
  },
  {
    term: "Multimodal",
    level: "Beginner",
    aka: ["vision", "image input", "mixed input"],
    short: "A model that understands more than text: images, audio, video, files.",
    explain:
      "A multimodal model can look at a screenshot, listen to a recording or read a PDF. You can point at things ('the red button in the top-right of this image') instead of describing them from scratch.",
    example: "Look at this screenshot. What error is shown and what should I click first?",
    tip: "Send the picture AND say what you want. 'What do you see?' invites a generic answer.",
  },
  {
    term: "Grounding",
    level: "Intermediate",
    aka: ["source-based answer", "answer only from the text", "stay in the document"],
    short: "Forcing the AI to base its answer on supplied sources instead of its memory.",
    explain:
      "Grounded answers come from documents, search results or data you provide. This sharply reduces invention and lets you verify each claim.",
    example: "Answer using ONLY the contract below. If the answer is not in it, reply 'Not stated in the document'.",
    tip: "Ask for the exact quote that supports each claim.",
  },
  {
    term: "Iteration",
    level: "Beginner",
    aka: ["refine", "follow-up", "try again", "improve"],
    short: "Improving an answer step by step with follow-up messages.",
    explain:
      "The first answer is a draft, not a verdict. The best users steer: keep what is good, point at what is wrong, and request a specific change.",
    example: "Keep paragraphs 1 and 3. Make paragraph 2 shorter and add a real-life example.",
    tip: "Name what to KEEP as well as what to change, so the AI does not rewrite everything.",
    avoid: "Replying only 'bad' or 'try again'. The AI cannot tell what was wrong.",
  },
  {
    term: "Ambiguity",
    level: "Beginner",
    aka: ["unclear request", "vague prompt", "misunderstanding"],
    short: "A request that can be read in more than one way.",
    explain:
      "'Make it better', 'something modern' or 'a short summary' mean different things to different people. When unsure, the AI picks the most average interpretation, which is rarely what you wanted.",
    example: "Make it better → Make it clearer for non-experts: shorter sentences, no jargon, keep every fact.",
    tip: "Replace judgment words (good, nice, modern, short) with measurable ones (under 100 words, flat design, two colours).",
  },
  {
    term: "Memory",
    level: "Intermediate",
    aka: ["saved memory", "remember this", "personalization"],
    short: "Facts the app stores about you between separate chats.",
    explain:
      "Some AI apps can save preferences (your job, writing style, projects) and apply them in new chats. It is different from the context window, which only lasts within one conversation.",
    example: "Remember that I'm a beginner photographer using a Canon R50 and prefer short answers.",
    tip: "Review and delete saved memories regularly, especially personal ones.",
  },
  {
    term: "Prompt Engineering",
    level: "Beginner",
    aka: ["prompting", "prompt design", "prompt craft"],
    short: "The practice of writing inputs that reliably produce the output you want.",
    explain:
      "It is not magic words. It is clear communication: goal, context, constraints, format and examples. zkPrompt's idea is simpler: learn the vocabulary AI understands best and the rest follows.",
    example: "Goal + Context + Constraints + Format → 'Write a refund email (goal) for a late parcel (context), polite and under 120 words (constraints), subject line plus body (format).'",
  },
];

export const chat: RawTerm[] = [
  {
    term: "Role / Persona",
    level: "Beginner",
    aka: ["act as", "you are a", "pretend to be", "expert mode"],
    short: "Telling the AI who to be so it answers from that point of view.",
    explain:
      "A role narrows the style, vocabulary and priorities of the answer. 'Act as a nutritionist' draws on different knowledge than 'act as a chef'. The role does not add new facts, but it focuses the response.",
    example: "Act as a senior career coach who interviews many engineers. Review my CV summary and be honest.",
    tip: "Pair a role with an audience: 'Explain as a pediatrician to a worried new parent'.",
    avoid: "Piling on grand titles ('world's best genius'). Specific beats superlative.",
  },
  {
    term: "Task",
    level: "Beginner",
    aka: ["goal", "objective", "what I want", "instruction verb"],
    short: "The single, clear action you want done.",
    explain:
      "Start with a strong verb: write, summarize, compare, list, fix, translate, classify, plan. One prompt with one primary task gets the best result; many tasks at once get diluted.",
    example: "Compare these two phone plans and recommend one for someone who travels often.",
    tip: "If you have three tasks, number them or send them in order.",
  },
  {
    term: "Context / Background",
    level: "Beginner",
    aka: ["background info", "situation", "details", "backstory"],
    short: "The facts about your situation that the AI cannot guess.",
    explain:
      "Who you are, who it is for, what you tried, what the constraints are. Context is what turns a generic answer into your answer.",
    example: "I run a 3-person bakery in Bandung. Customers mostly order via WhatsApp. I want to start taking pre-orders.",
    tip: "Add the 'why' as well as the 'what'. Goals change what the best answer is.",
  },
  {
    term: "Output Format",
    level: "Beginner",
    aka: ["format", "response format", "structure", "layout"],
    short: "The shape you want the answer in: bullets, table, steps, JSON, email...",
    explain:
      "AI will happily choose a format for you, often a long wall of text. Naming the format makes the answer scannable and ready to use.",
    example: "Give me a table with columns: Option, Cost, Pros, Cons. Then one sentence of recommendation.",
    tip: "Say where it will be used: 'for a slide', 'for a WhatsApp message', 'for Excel'.",
  },
  {
    term: "Constraints",
    level: "Beginner",
    aka: ["rules", "limits", "must", "must not", "boundaries"],
    short: "Hard limits the answer must respect.",
    explain:
      "Word count, banned words, budget, language level, tools allowed. Constraints are the cheapest way to improve quality because they remove unwanted options.",
    example: "Max 80 words. No emojis. Do not mention price. Must include the word 'free trial'.",
    tip: "Use positive instructions ('write in plain words') alongside negative ones ('no jargon').",
  },
  {
    term: "Tone",
    level: "Beginner",
    aka: ["voice", "mood", "style of speaking", "register"],
    short: "How the text should feel: formal, friendly, urgent, playful...",
    explain:
      "Tone words are well understood by models. Combine two or three for precision, such as 'warm but professional' or 'confident, not arrogant'.",
    example: "Write it in a warm, respectful, slightly humorous tone, like a trusted neighbour.",
    avoid: "Tone words that contradict each other (e.g. 'very formal and super casual').",
  },
  {
    term: "Audience",
    level: "Beginner",
    aka: ["target reader", "who is it for", "reader level"],
    short: "The person who will read the answer.",
    explain:
      "Naming the audience controls depth, vocabulary and examples. The same topic is explained differently to a child, a manager or an expert.",
    example: "Explain inflation to a 12-year-old using a pizza example.",
    tip: "Add the reader's knowledge level: 'no prior knowledge' or 'knows basic SQL'.",
  },
  {
    term: "Zero-shot",
    level: "Intermediate",
    aka: ["no examples", "direct instruction"],
    short: "Asking for a task with instructions only, no examples.",
    explain:
      "Works well for common tasks. If the output is off in style or format, move to few-shot by adding examples.",
    example: "Classify this review as Positive, Negative or Neutral: 'Delivery was late but the food was great.'",
  },
  {
    term: "Few-shot Examples",
    level: "Intermediate",
    aka: ["examples", "sample", "show don't tell", "in-context learning", "one-shot"],
    short: "Showing 2-5 examples of input → desired output.",
    explain:
      "Models copy patterns extremely well. Examples teach style, format and edge-case handling faster than a paragraph of rules.",
    example: "Rewrite titles in my style.\nInput: 'How to Save Money' → Output: 'Save More: 7 Money Moves'\nInput: 'Healthy Breakfast Ideas' → Output:",
    tip: "Make examples diverse. If all samples look the same, the AI will copy them too literally.",
  },
  {
    term: "Delimiters",
    level: "Intermediate",
    aka: ["separators", "triple quotes", "XML tags", "markers"],
    short: "Markers that separate instructions from the material to work on.",
    explain:
      "When you paste text, the AI can mix up your instructions with the content. Wrapping content in --- lines, triple quotes or tags like <article> keeps them apart and also reduces prompt injection.",
    example: "Summarize the text between <article> tags in 3 bullets.\n<article>\n...pasted text...\n</article>",
  },
  {
    term: "Clarifying Questions",
    level: "Beginner",
    aka: ["ask me first", "interview me", "ask before answering"],
    short: "Asking the AI to question you first instead of guessing.",
    explain:
      "For complex tasks the AI normally guesses missing details. Inviting questions makes it collect what it needs and gives far better results.",
    example: "Before you write anything, ask me up to 5 questions you need to do this well. Wait for my answers.",
    tip: "Great for business plans, trip plans, contracts and anything personal.",
  },
  {
    term: "Summarize / TL;DR",
    level: "Beginner",
    aka: ["summary", "tldr", "short version", "key points", "gist"],
    short: "Shrink long content to what matters.",
    explain:
      "Say how short and for what purpose. A summary for a decision is different from a summary for revision.",
    example: "Summarize this in 5 bullets, then add one line: 'What should I do next?'",
    tip: "Ask for 'key decisions, open questions, action items' for meetings.",
  },
  {
    term: "ELI5 (Explain Like I'm 5)",
    level: "Beginner",
    aka: ["simple explanation", "explain simply", "for beginners", "layman"],
    short: "Request a very simple, jargon-free explanation.",
    explain:
      "A shortcut that every model understands. Use it to get unstuck, then ask for 'one level deeper' to climb gradually.",
    example: "ELI5: how does a VPN work? Then give me one more detailed paragraph for an adult beginner.",
  },
  {
    term: "Step-by-step",
    level: "Beginner",
    aka: ["tutorial", "walkthrough", "how-to", "instructions"],
    short: "Numbered actions in the order you would do them.",
    explain:
      "Specify the starting point and tools so the steps fit your real situation.",
    example: "Give me step-by-step instructions to set up two-factor authentication on Gmail using an iPhone. Number each step.",
    tip: "Add 'tell me what I should see after each step' to catch mistakes early.",
  },
  {
    term: "Compare & Contrast",
    level: "Beginner",
    aka: ["versus", "vs", "difference between", "which is better"],
    short: "Side-by-side evaluation of two or more options.",
    explain:
      "Give criteria that matter to you; otherwise the AI picks generic ones.",
    example: "Compare Notion vs Obsidian for a solo student. Criteria: price, offline use, learning curve. End with a pick.",
  },
  {
    term: "Brainstorm",
    level: "Beginner",
    aka: ["ideas", "ideate", "give me options", "suggestions"],
    short: "Generate many different ideas quickly.",
    explain:
      "Ask for quantity, variety and no judgment first, then ask the AI to rank or cluster the ideas.",
    example: "Brainstorm 20 ideas for a birthday surprise under $30. Mix safe and weird. Then star your top 3.",
    tip: "A second pass 'Now combine ideas 4 and 11' often gives the best result.",
  },
  {
    term: "Critique / Feedback",
    level: "Intermediate",
    aka: ["review my work", "be honest", "roast", "red team", "improve"],
    short: "Ask the AI to evaluate your work instead of praising it.",
    explain:
      "AI tends to be polite and agreeable. Request specific criteria and permission to be blunt to get real feedback.",
    example: "Critique my pitch. Be direct, no flattery. List the 3 weakest points and how to fix each.",
    avoid: "Asking 'is this good?'. You will almost always get 'yes'.",
  },
  {
    term: "Continue / Expand",
    level: "Beginner",
    aka: ["go on", "elaborate", "more detail", "extend", "tell me more"],
    short: "Request more depth or length on part of an answer.",
    explain:
      "Point to the exact section you want expanded, otherwise the AI may repeat itself.",
    example: "Expand point 3 with a real-world example and common mistakes. Leave the rest as is.",
  },
  {
    term: "Regenerate / New Variation",
    level: "Beginner",
    aka: ["redo", "another version", "alternatives", "different answer"],
    short: "Get a fresh answer to the same prompt.",
    explain:
      "AI output is probabilistic, so the same prompt can produce different results. Ask for several options at once to compare.",
    example: "Give me 3 versions of this headline: one funny, one serious, one curious.",
  },
];

export const reasoning: RawTerm[] = [
  {
    term: "Chain of Thought",
    level: "Intermediate",
    aka: ["CoT", "show your reasoning", "think aloud", "work through it"],
    short: "Making the AI write intermediate reasoning before the final answer.",
    explain:
      "On maths, logic and multi-step problems, writing out the steps improves accuracy because every step is generated before the conclusion. Many 'thinking' models do this automatically behind the scenes.",
    example: "Solve this step by step, showing your calculations. Then state the final answer on its own line.",
    tip: "With dedicated reasoning models you usually do not need to ask; just give a clear goal.",
  },
  {
    term: "Think Before Answering",
    level: "Beginner",
    aka: ["take your time", "think carefully", "deliberate", "slow down"],
    short: "Asks the model to spend effort on reasoning before replying.",
    explain:
      "Useful for tricky questions where the first instinctive answer is often wrong. Combine with a request for the final answer in a fixed place so you can find it.",
    example: "Think carefully before answering. Put the final answer under the heading 'Answer'.",
  },
  {
    term: "Decomposition",
    level: "Intermediate",
    aka: ["break it down", "split into parts", "sub-tasks", "divide and conquer"],
    short: "Splitting a big problem into smaller ones.",
    explain:
      "Models handle small clear tasks better than huge vague ones. Ask the AI to list sub-problems first, then solve them in order.",
    example: "I want to launch an online course. Break the project into phases and tasks, then we'll go phase by phase.",
  },
  {
    term: "Assumptions",
    level: "Intermediate",
    aka: ["state your assumptions", "what are you assuming", "unknowns"],
    short: "The things the AI treats as true without being told.",
    explain:
      "If you ask the AI to list its assumptions you can spot misunderstandings before they turn into a long, wrong answer.",
    example: "List the assumptions you are making about my budget and timeline, then answer. I'll correct any that are wrong.",
  },
  {
    term: "Self-check / Verify",
    level: "Intermediate",
    aka: ["double-check", "review your answer", "validate", "sanity check"],
    short: "Ask the AI to review its own result for errors.",
    explain:
      "A second pass often catches arithmetic slips, missed constraints or logical gaps. It is not perfect, but cheap and effective.",
    example: "Now check your answer against each of my constraints one by one. Fix anything that fails.",
    avoid: "Trusting a self-check for high-stakes facts. Verify externally.",
  },
  {
    term: "Confidence Level",
    level: "Intermediate",
    aka: ["how sure are you", "certainty", "uncertainty", "probability"],
    short: "Make the AI show how certain it is about each claim.",
    explain:
      "Separating 'known', 'likely' and 'guess' helps you decide what to verify.",
    example: "Mark each claim as High, Medium or Low confidence, and say what would raise the Low ones.",
  },
  {
    term: "Alternatives & Trade-offs",
    level: "Intermediate",
    aka: ["options", "pros and cons", "other approaches", "decision matrix"],
    short: "See several approaches with their costs and benefits.",
    explain:
      "A single recommended path hides risks. Ask for 2-4 options and the conditions under which each wins.",
    example: "Give me 3 ways to fund this project. For each: pros, cons, risk, and when it's the best choice.",
  },
  {
    term: "Devil's Advocate",
    level: "Intermediate",
    aka: ["argue against", "counter-argument", "stress test", "challenge me"],
    short: "Request the strongest argument against your idea.",
    explain:
      "Counteracts the AI's tendency to agree with you. It surfaces blind spots before real-world consequences.",
    example: "Play devil's advocate against my plan to quit my job for freelancing. Be specific and realistic.",
  },
  {
    term: "First Principles",
    level: "Advanced",
    aka: ["from scratch", "fundamentals", "root cause", "why"],
    short: "Reason from basic truths instead of copying existing solutions.",
    explain:
      "Useful when conventional advice does not fit. Ask the AI to strip a problem down to facts and rebuild from there.",
    example: "Using first principles, why is my cafe not profitable? List the core cost and revenue drivers and rebuild a plan from them.",
  },
  {
    term: "Show Work vs. Final Answer",
    level: "Beginner",
    aka: ["just the answer", "only result", "no explanation", "brief"],
    short: "Control whether you see the reasoning or just the result.",
    explain:
      "State your preference explicitly. For learning, ask for working. For production use, ask for the answer only.",
    example: "Give only the final number and unit, nothing else.",
  },
];

export const writing: RawTerm[] = [
  {
    term: "Rewrite / Rephrase",
    level: "Beginner",
    aka: ["paraphrase", "reword", "say it differently", "improve wording"],
    short: "Change the wording while keeping the meaning.",
    explain:
      "Say what should change (tone, length, clarity) and what must not (facts, names, numbers).",
    example: "Rewrite this email to sound more confident and shorter. Keep all dates and amounts unchanged.",
  },
  {
    term: "Proofread",
    level: "Beginner",
    aka: ["fix grammar", "spell check", "correct mistakes", "edit"],
    short: "Fix spelling, grammar and punctuation only.",
    explain:
      "Without limits, AI may restyle everything. 'Proofread' means minimal changes; 'edit' allows more.",
    example: "Proofread only. Don't change my wording or style. Show corrections in a list.",
    tip: "Ask for a 'changes list' so you can learn from mistakes.",
  },
  {
    term: "Translate",
    level: "Beginner",
    aka: ["translation", "convert language", "in Spanish"],
    short: "Convert text between languages.",
    explain:
      "State source language, target language, and the register (formal or casual). Mention regional variants (Brazilian vs European Portuguese).",
    example: "Translate to Indonesian, informal tone suitable for a WhatsApp group. Keep emojis and product names.",
  },
  {
    term: "Localize",
    level: "Intermediate",
    aka: ["localization", "adapt for culture", "regional version"],
    short: "Adapt text to a culture, not just translate words.",
    explain:
      "Idioms, units, currencies, dates and humour differ by region. Localization rewrites so it feels native.",
    example: "Localize this US ad for Japan: convert units and currency, replace baseball idioms, polite register.",
  },
  {
    term: "Style Transfer",
    level: "Advanced",
    aka: ["write like", "mimic voice", "match my style", "in the style of"],
    short: "Write new text in a given voice.",
    explain:
      "Provide a sample of the style (your own writing works best) and ask the AI to describe it first, then apply it.",
    example: "Here are 3 posts I wrote: [...]. Describe my style in 5 traits, then write a new post about remote work in that style.",
    avoid: "Imitating a living author's work to pass as theirs.",
  },
  {
    term: "Reading Level",
    level: "Beginner",
    aka: ["grade level", "simple language", "plain language", "CEFR"],
    short: "Set the complexity of the language.",
    explain:
      "Use a grade ('8th grade'), a CEFR level ('B1 English') or plain words ('no jargon'). It is one of the most reliable controls.",
    example: "Rewrite at a B1 English level. Short sentences. Explain any technical word in brackets.",
  },
  {
    term: "Length Control",
    level: "Beginner",
    aka: ["word count", "shorter", "longer", "concise", "brief"],
    short: "State the size of the answer.",
    explain:
      "Use numbers: words, sentences, bullets or paragraphs. 'Short' means something different every time.",
    example: "Exactly 3 sentences. Each under 20 words.",
    tip: "Ask for 'about N words' rather than exact counts; models are approximate counters.",
  },
  {
    term: "Outline First",
    level: "Beginner",
    aka: ["structure", "skeleton", "table of contents", "draft plan"],
    short: "Agree on the structure before the full text.",
    explain:
      "Fixing the outline is faster than rewriting a long draft. Approve or edit it, then ask for each section.",
    example: "Give me an outline for a 1,000-word blog post on sleep hygiene. Wait for my approval before writing.",
  },
  {
    term: "Call to Action (CTA)",
    level: "Beginner",
    aka: ["CTA", "next step", "persuade", "conversion"],
    short: "The action you want the reader to take after reading.",
    explain:
      "Telling the AI the desired action shapes the entire text: structure, urgency and closing line.",
    example: "End with one clear CTA: book a free 15-minute call. Make it low-pressure.",
  },
  {
    term: "Email / Message Drafting",
    level: "Beginner",
    aka: ["write an email", "reply to", "letter", "cover letter"],
    short: "Produce ready-to-send messages.",
    explain:
      "Give recipient, purpose, key points, and relationship. Paste the message you are replying to.",
    example: "Draft a reply to the email below. I want to decline politely but keep the door open. Under 100 words.\n---\n[email]",
  },
  {
    term: "SEO Keywords",
    level: "Intermediate",
    aka: ["search optimization", "keywords", "meta description", "headline"],
    short: "Words people search for that you want in your text.",
    explain:
      "List the main keyword and a few related ones, and ask for natural use (not stuffing). Ask for title tag and meta description too.",
    example: "Write a blog intro using the keyword 'standing desk for small spaces' once naturally. Add a 155-character meta description.",
  },
];

export const creative: RawTerm[] = [
  {
    term: "Worldbuilding",
    level: "Intermediate",
    aka: ["setting", "universe", "lore", "fantasy world"],
    short: "Designing the rules, places and history of a fictional world.",
    explain:
      "Give the genre, tech or magic level and tone, then build layer by layer: geography, cultures, conflicts.",
    example: "Help me build a low-magic coastal fantasy world. Start with geography and 3 rival factions. Keep each under 80 words.",
  },
  {
    term: "Character Sheet",
    level: "Beginner",
    aka: ["character profile", "persona card", "protagonist"],
    short: "A fixed profile of a character the AI should stay consistent with.",
    explain:
      "Name, age, goal, fear, speech style, secrets. Paste it again when the story is long.",
    example: "Character: Mira, 34, ex-pilot, sarcastic, afraid of water, never swears. Use this profile for all dialogue.",
  },
  {
    term: "Point of View (POV)",
    level: "Intermediate",
    aka: ["first person", "third person", "narrator"],
    short: "Who is telling the story and how much they know.",
    explain:
      "First person, third person limited and omniscient give very different results. Name it explicitly.",
    example: "Write the scene in first person, past tense, from the thief's perspective.",
  },
  {
    term: "Show, Don't Tell",
    level: "Intermediate",
    aka: ["sensory detail", "vivid", "descriptive", "immersive"],
    short: "Convey feelings through actions and details, not labels.",
    explain:
      "Models tend to state emotions ('she was sad'). Ask for sensory detail and subtext to get richer prose.",
    example: "Rewrite so we never say she's nervous. Show it through her hands, breath and what she notices.",
  },
  {
    term: "Roleplay / Stay in Character",
    level: "Beginner",
    aka: ["role-play", "RP", "act as character", "interactive story"],
    short: "The AI plays a character in a live back-and-forth.",
    explain:
      "Define the character, scene, your role and boundaries. Add a rule for stepping out ('OOC:') so you can give directions without breaking the story.",
    example: "You're a medieval innkeeper. I'm a traveller. Stay in character; I'll use (OOC) for out-of-story notes.",
    tip: "Great for language practice, interview practice and tough conversations.",
  },
  {
    term: "Game Master",
    level: "Intermediate",
    aka: ["text adventure", "dungeon master", "DM", "interactive fiction", "RPG"],
    short: "AI runs a text game, with rules, dice and consequences.",
    explain:
      "Set the system (e.g. simple d6 rules), tone and what the AI tracks (health, inventory). Ask for choices at the end of every turn.",
    example: "Be my game master for a noir detective game. Track my clues and health. End each turn with 3 choices.",
  },
  {
    term: "Plot Beats",
    level: "Intermediate",
    aka: ["story structure", "three-act", "outline of story", "hero's journey"],
    short: "The key turning points of a story.",
    explain:
      "Ask for a beat sheet before writing scenes, so the story has a shape: setup, conflict, twist, resolution.",
    example: "Give me a 10-beat plot for a heist comedy set on a cruise ship. One line per beat.",
  },
  {
    term: "Constraint-based Creativity",
    level: "Intermediate",
    aka: ["creative limits", "challenge", "no clichés", "unusual"],
    short: "Using odd limits to push the AI away from clichés.",
    explain:
      "Open prompts yield average ideas. Limits like banned words, formats or forced mash-ups produce more original work.",
    example: "Write a poem about the ocean without using the words 'blue', 'wave', 'salt' or 'endless'.",
  },
  {
    term: "Dialogue",
    level: "Beginner",
    aka: ["conversation", "script", "screenplay", "speech"],
    short: "Characters speaking to one another.",
    explain:
      "Give each speaker a distinct voice and a goal that conflicts with the other's. Ask for subtext.",
    example: "Write a tense dialogue between a landlord and tenant. Landlord is polite but evasive; tenant is exhausted. 12 lines.",
  },
];
