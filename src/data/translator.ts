import type { CategoryId } from "./types";

export interface Swap {
  category: CategoryId;
  human: string;
  ai: string;
  why: string;
}

export const swaps: Swap[] = [
  {
    category: "chat",
    human: "Make this better.",
    ai: "Rewrite this to be clearer and more concise for a non-expert reader. Keep all facts. Max 120 words.",
    why: "'Better' has no measurable meaning. Name the quality, audience and limit.",
  },
  {
    category: "chat",
    human: "Tell me about marketing.",
    ai: "Explain the 5 core concepts of digital marketing to a beginner who runs a small online shop. Use one real example per concept.",
    why: "A narrow task + audience + format replaces a vague topic.",
  },
  {
    category: "chat",
    human: "That's wrong, do it again.",
    ai: "Point 2 is incorrect: the deadline is June, not May. Keep the rest and regenerate point 2 only.",
    why: "Say what is wrong and what to keep.",
  },
  {
    category: "reasoning",
    human: "Should I take this job?",
    ai: "Help me decide between Job A and Job B. Ask me 5 questions about my priorities first, then compare them in a table and give a recommendation with the biggest risk.",
    why: "Invites questions, criteria and trade-offs instead of a generic opinion.",
  },
  {
    category: "image",
    human: "Draw a cool dragon.",
    ai: "Epic fantasy illustration of a red dragon perched on a snowy cliff at dusk, wings half-open, dramatic rim lighting, painterly style, wide shot, 16:9.",
    why: "Subject + setting + lighting + style + framing + ratio.",
  },
  {
    category: "image",
    human: "Change the background of my photo.",
    ai: "Replace only the background with a sunlit beach. Keep the person, clothing, pose and lighting exactly the same. Match shadows to the new light.",
    why: "State what changes and what stays untouched.",
  },
  {
    category: "image",
    human: "Make a logo for my coffee shop.",
    ai: "Minimal flat vector logo for 'Beanline Coffee': a simple coffee bean made from one continuous line, dark brown on cream, centered, no gradients, lots of white space.",
    why: "Medium, colours, composition and what to avoid.",
  },
  {
    category: "video",
    human: "Make a video of a city.",
    ai: "Cinematic aerial drone shot slowly flying over a neon-lit city at night, light rain, reflections on wet streets, 24fps, smooth forward motion, 8 seconds.",
    why: "Camera movement, mood and duration make video predictable.",
  },
  {
    category: "audio",
    human: "Read this out loud nicely.",
    ai: "Read this as a calm audiobook narrator, medium-slow pace, warm tone, pause briefly at each paragraph.",
    why: "Pace, tone and role replace 'nicely'.",
  },
  {
    category: "search",
    human: "What's the latest iPhone?",
    ai: "Search the web and tell me the newest iPhone model officially released as of today. Give the release date and a link to Apple's official page.",
    why: "Live search + date + official source = reliable answer.",
  },
  {
    category: "search",
    human: "Is this true?",
    ai: "Fact-check this claim: '[paste]'. Give evidence for and against from reliable sources with dates, then a verdict: True, False, or Mixed.",
    why: "Defines the verdict scale and demands sources.",
  },
  {
    category: "code",
    human: "Make me a website.",
    ai: "Build a responsive one-page website for a yoga studio in React + Tailwind. Sections: hero, classes, pricing, testimonials, contact form. Calm, earthy colours, mobile-first.",
    why: "Stack, sections, mood and responsiveness remove guesswork.",
  },
  {
    category: "code",
    human: "My code doesn't work.",
    ai: "Expected: the form submits and shows a success message. Actual: the page reloads and no message appears. No console errors. Here's the code. What's the root cause and the smallest fix?",
    why: "Expected vs actual + code + minimal fix = fast debugging.",
  },
  {
    category: "code",
    human: "Change the button colour.",
    ai: "Change only the 'Subscribe' button background to #16A34A with white text. Don't modify any other styles or files.",
    why: "Scope the change to prevent collateral edits.",
  },
  {
    category: "data",
    human: "Look at this spreadsheet.",
    ai: "Analyze the attached sales.csv. Find the top 5 products by revenue and the month with the biggest drop. Show the calculation and a bar chart.",
    why: "Specific questions produce specific, checkable results.",
  },
  {
    category: "writing",
    human: "Write something for my boss.",
    ai: "Write a 100-word status update email to my manager. Include: project finished, one risk, one request for approval. Tone: professional and direct.",
    why: "Reader, content points, length and tone.",
  },
  {
    category: "agents",
    human: "Do everything for me.",
    ai: "Goal: book a 3-day trip to Bali under $600. First show your plan and budget breakdown. Ask me before booking anything.",
    why: "Goal + constraint + approval checkpoint.",
  },
  {
    category: "safety",
    human: "Tell me what medicine to take.",
    ai: "Explain in plain language what these symptoms can commonly indicate and list 5 questions to ask a doctor. This is for understanding only, not a diagnosis.",
    why: "Frames the AI as an explainer and keeps a professional in the loop.",
  },
];
