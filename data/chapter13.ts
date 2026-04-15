import { Chapter } from '../types/quiz'

export const chapter13: Chapter = {
  id: 'ch13',
  number: 13,
  title: 'Markdown — Writing Instructions',
  description: 'Master Markdown as the specification language for AI-native development',
  theme: {
    primary: 'purple-600',
    secondary: 'purple-400',
    gradient: 'from-purple-600 to-purple-900',
    bg: 'bg-purple-50',
    text: 'text-purple-700',
    badge: 'bg-purple-100 text-purple-700',
    button: 'bg-purple-600 hover:bg-purple-700',
    correct: 'bg-green-100 border-green-500 text-green-800',
    wrong: 'bg-red-100 border-red-500 text-red-800',
    timer: 'bg-purple-600',
    timerWarn: 'bg-yellow-500',
    timerDanger: 'bg-red-600',
  },
  questions: [

    // LESSON 1: Why Markdown Matters
    {
      id: 1,
      question: "What is the primary role of Markdown in AI-Driven Development (AIDD)?",
      options: { A: "A styling language for websites", B: "The specification language that lets you tell AI agents what to build — understood by both humans and AI", C: "A replacement for Python", D: "A database query language" },
      correct: "B",
      explanation: "Markdown is the specification language of AIDD. It's structured text that humans can read easily and computers can parse perfectly — the bridge between human intent and AI execution.",
      studyNote: "Markdown was created in 2004 by John Gruber. CommonMark (2014) provides the formal specification. GitHub Flavored Markdown (GFM) extends it with tables, task lists, and strikethrough."
    },
    {
      id: 2,
      question: "What is the key difference between unstructured text and structured Markdown when communicating with AI?",
      options: { A: "Markdown is shorter", B: "Structured Markdown removes ambiguity — AI knows exactly how many features exist, their sequence, and error handling; unstructured text forces AI to guess", C: "Unstructured text is always better", D: "There is no practical difference" },
      correct: "B",
      explanation: "Unstructured: 'I need a weather app with temperature, conditions, humidity, wind...' AI must guess: how many features? What order? Structured Markdown: explicit feature list, numbered user flow, error handling in its own item — AI knows exactly what to build.",
      studyNote: "Real comparison from the lesson: Unstructured weather app spec → AI generated only temperature, missing humidity/wind/error handling. Structured spec → AI generated all 4 features, user flow, and error handling."
    },
    {
      id: 3,
      question: "What are the three AIDD layers and which one uses Markdown?",
      options: { A: "Frontend, Backend, Database — Markdown is in the Database layer", B: "Intent Layer (human writes Markdown specs), Reasoning Layer (AI plans), Implementation Layer (AI generates code)", C: "Design, Development, Testing — Markdown is in Testing", D: "Input, Process, Output — Markdown is in all three equally" },
      correct: "B",
      explanation: "Layer 1 = Intent Layer (YOU write Markdown specifications). Layer 2 = Reasoning Layer (AI reads your spec and figures out implementation). Layer 3 = Implementation Layer (AI generates actual code).",
      studyNote: "Key principle: The specification represents YOUR intent — the authoritative definition of what should be built. Even when AI helps draft the spec, you have final approval authority."
    },
    {
      id: 4,
      question: "Why does the lesson say Markdown stays in Layer 1 (Intent Layer) even when AI helps write the spec?",
      options: { A: "AI cannot write Markdown", B: "The specification represents your intent — if requirements change, you change the spec and AI rebuilds to match. You stay in control.", C: "Layer 1 is only for humans", D: "AI cannot read Layer 1 documents" },
      correct: "B",
      explanation: "The specification is the authoritative source of truth. Implementation must match the specification, not the reverse. This keeps the developer in control: change the spec, AI rebuilds to match.",
      studyNote: "This is the fundamental power shift in AIDD: you own the specification. AI owns the implementation. Clear separation of responsibilities."
    },
    {
      id: 5,
      question: "At the technical level (tokens and attention), why does structured Markdown improve LLM comprehension compared to continuous prose?",
      options: { A: "Markdown compresses tokens using a special encoding scheme", B: "Headings like '## Features' create attention cues that focus the model's attention mechanism on relevant sections instead of treating the document as one continuous stream", C: "Markdown prevents the model from hallucinating by limiting vocabulary", D: "Structured text reduces the context window usage by 50%" },
      correct: "B",
      explanation: "LLMs process text as tokens. Markdown headings create 'semantic anchors' that focus attention on relevant sections. Without structure, the model treats the entire document as one undifferentiated stream of tokens.",
      studyNote: "This is why Markdown is called 'structured text' — the structure itself communicates intent. Better structure = better AI comprehension = better code generation."
    },
    {
      id: 6,
      question: "In which four real-world AIDD scenarios will you use Markdown?",
      options: { A: "Database queries, API calls, server configuration, and deployment scripts", B: "GitHub README files, Specifications for AI agents, Documentation sites, and AI Chat Prompts", C: "Email, Slack, Jira, and Confluence only", D: "HTML pages, CSS stylesheets, JavaScript files, and JSON configs" },
      correct: "B",
      explanation: "The four real-world uses: (1) GitHub README files — explain projects, (2) Specifications for AI agents — describe what to build, (3) Documentation sites like Docusaurus, (4) AI Chat Prompts — structured requests get better results than paragraphs.",
      studyNote: "Markdown's dual nature makes it powerful: human-readable (no special software needed) AND machine-parseable (AI extracts meaning). This is why it's the universal format for specifications."
    },
    {
      id: 7,
      question: "Which free tool is recommended for beginners to immediately start writing and previewing Markdown?",
      options: { A: "Microsoft Word", B: "StackEdit (stackedit.io) — browser-based, no install, split-pane editor with live preview", C: "Adobe Acrobat", D: "Google Docs" },
      correct: "B",
      explanation: "StackEdit.io is recommended for beginners: browser-based (no install), split-pane editor showing raw Markdown on left and rendered output on right. VS Code with Ctrl+Shift+V preview is the alternative for developers.",
      studyNote: "Other options: VS Code (free, press Ctrl+Shift+V for preview), GitHub (edit README.md directly with Preview tab). Pick whichever feels comfortable — they all produce the same Markdown."
    },
    {
      id: 8,
      question: "What is the Verification Framework for validating AI responses about your Markdown?",
      options: { A: "Trust AI output completely; it doesn't make mistakes", B: "Check against what you know → Ask AI to explain reasoning → Test specific claims → Cross-reference with another AI or CommonMark spec", C: "Only verify AI responses on weekdays", D: "Verification is not needed for Markdown" },
      correct: "B",
      explanation: "4-step framework: (1) Check against what you know from the lesson, (2) Ask AI to explain its reasoning (don't accept 'yes, that's correct'), (3) Test specific claims yourself, (4) Cross-reference with another AI or CommonMark spec.",
      studyNote: "Key test: if AI says your spec is 'very clear' — ask it to IMPLEMENT the spec. If the generated code doesn't match what you wanted, your spec wasn't actually clear."
    },
    {
      id: 9,
      question: "What are the two most common Markdown file extensions and are they functionally different?",
      options: { A: ".md and .txt — they are very different", B: ".md (standard, recommended) and .markdown (verbose alternative) — both are functionally equivalent and recognized by all major editors", C: ".md and .mkd — they have different rendering", D: ".md only — there is no alternative" },
      correct: "B",
      explanation: ".md is the standard, recommended extension. .markdown is the verbose alternative and less common. Both extensions are functionally equivalent — all major editors and platforms recognize both.",
      studyNote: "Always use .md for your files. It's shorter, universally recognized, and is the convention used in GitHub README files, CLAUDE.md, AGENTS.md, and SKILL.md."
    },
    {
      id: 10,
      question: "What two Markdown 'flavors' are mentioned and what does GitHub Flavored Markdown (GFM) add?",
      options: { A: "Basic and Advanced — GFM adds colors and animations", B: "CommonMark (base standard) and GFM (extends CommonMark with tables, task lists (- [ ]), and strikethrough (~~text~~))", C: "Lightweight and Heavy — GFM adds more formatting", D: "Text and HTML — GFM adds JavaScript support" },
      correct: "B",
      explanation: "CommonMark is the formal base standard (2014). GFM (GitHub Flavored Markdown) extends it with: tables, task lists using (- [ ] syntax), and strikethrough using ~~text~~. Most tools you'll use support GFM.",
      studyNote: "When you see task checkboxes like: - [ ] Incomplete task or - [x] Complete task in GitHub — that's GFM syntax. CommonMark alone doesn't support this."
    },

    // LESSON 2: Headings
    {
      id: 11,
      question: "What is the correct Markdown syntax to create a Level 1 (largest) heading?",
      options: { A: "## Level 1 Heading", B: "# Level 1 Heading (single hash + space)", C: "=== Level 1 Heading ===", D: "<h1>Level 1 Heading</h1>" },
      correct: "B",
      explanation: "One hash (#) + space = H1 (largest). Two hashes (##) = H2. Three (###) = H3. More hashes = smaller heading. Always include a space after the hash symbols — #Heading without space is wrong.",
      studyNote: "Heading levels: # = H1 (document title, use ONCE), ## = H2 (main sections), ### = H3 (subsections), #### = H4 (deep technical details). Levels 5-6 are rarely needed in specifications."
    },
    {
      id: 12,
      question: "What is the 'Level 1 heading rule' for specification documents?",
      options: { A: "Use as many Level 1 headings as you want", B: "Use Level 1 (#) exactly ONCE at the top as the document title; all main sections use Level 2 (##)", C: "Level 1 headings are optional", D: "Use Level 1 for every new topic" },
      correct: "B",
      explanation: "Level 1 (# Title) should appear exactly once — as the document title. Using multiple Level 1 headings (# Problem, # Features, # Installation) is wrong. Main sections should be Level 2 (## Problem, ## Features, ## Installation).",
      studyNote: "This is one of the three common mistakes: using multiple Level 1 headings. The correct pattern: # My App (once, title) then ## Problem, ## Features, ## Installation for sections."
    },
    {
      id: 13,
      question: "Why is 'skipping heading levels' a problem for AI agents?",
      options: { A: "It makes documents look ugly", B: "It breaks the logical map — AI loses the parent-child relationship between sections. Going from # directly to ### means AI doesn't know what ### belongs to.", C: "Skipping levels causes syntax errors", D: "It increases token count" },
      correct: "B",
      explanation: "Skipping from H1 to H3 (### Step 1 before any ##) breaks the hierarchy. The AI loses structural understanding of what belongs to what. It's like putting 'Vacation Photos' directly under 'Main Computer' without a 'Photos' folder.",
      studyNote: "Also breaks accessibility for screen readers. Always include intermediate levels: # Project → ## Installation → ### Step 1. Never # Project → ### Step 1."
    },
    {
      id: 14,
      question: "In a specification document, what are headings Level 4 (####) intended for?",
      options: { A: "The main document title", B: "Deep technical details like constraints, edge cases, or exceptions within a subsection", C: "The most important sections", D: "Level 4 headings are never used" },
      correct: "B",
      explanation: "Level 4 (####) is for deep technical details — constraints, edge cases, or exceptions within a subsection. Levels 5-6 should be avoided in specifications — if you need them, your document structure is probably too complex.",
      studyNote: "Rule of thumb: if you're creating Level 5+ headings, consider reorganizing your document. Complex specifications should use heading levels 1-4 maximum."
    },
    {
      id: 15,
      question: "What does a properly structured 4-level specification hierarchy look like for a Task List App?",
      options: {
        A: "# Task List App → ## Problem → ## Features → ### Add Tasks → ### View Tasks",
        B: "# Task List App → # Problem → # Features → ## Add Tasks",
        C: "### Task List App → ## Problem → # Features",
        D: "# Task List → ### Problem → ### Features"
      },
      correct: "A",
      explanation: "Correct hierarchy: # Task List App (title, once) → ## Problem, ## Features, ## Expected Output, ## Installation (main sections) → ### Add Tasks, ### View Tasks under ## Features (subsections). No skipped levels.",
      studyNote: "The Task Tracker App is the running example built across all 5 lessons. By Lesson 5, it includes headings + lists + code blocks + links + images — a complete specification."
    },
    {
      id: 16,
      question: "When AI parses your specification with clear headings, what three things can it do that it cannot do without structure?",
      options: { A: "Write faster, use fewer tokens, and save money", B: "Parse document structure, find specific information instantly, validate completeness (does spec include Problem section?), and generate better-organized code", C: "Connect to the internet, access databases, and send emails", D: "Create images, videos, and audio" },
      correct: "B",
      explanation: "Clear headings let AI: (1) Parse structure ('this document has 4 main sections'), (2) Find specific information ('features are in ## Features'), (3) Validate completeness ('does this have a Problem section?'), (4) Generate code organized to match your spec structure.",
      studyNote: "Expert insight: heading levels ARE semantic information. Heading hierarchy tells AI which sections are parallel (equal level) vs. hierarchical (subsection of another). This shapes how AI organizes generated code."
    },
    {
      id: 17,
      question: "What is Mistake 1 in heading syntax that beginners commonly make?",
      options: { A: "Using too many headings", B: "Forgetting the space after hash symbols — '#Heading' is WRONG, '# Heading' is correct", C: "Using lowercase letters in headings", D: "Using punctuation in heading text" },
      correct: "B",
      explanation: "Always put a space after the hash symbols. '#Heading' without a space does NOT create a heading in Markdown — it renders as literal text. '# Heading' (with space) creates the H1.",
      studyNote: "The three common heading mistakes: (1) Forgetting the space (#Heading), (2) Multiple Level 1 headings, (3) Skipping levels (# → ### without ##). Avoid all three."
    },
    {
      id: 18,
      question: "How do headings function as 'navigation landmarks' for AI agents when processing a specification?",
      options: { A: "They create hyperlinks AI can follow", B: "Headings let AI quickly locate sections (Features, Installation, Expected Output) without reading every word — speeding processing and improving accuracy", C: "Headings are ignored by AI and only help humans", D: "Headings create a database index for AI" },
      correct: "B",
      explanation: "Expert insight from the lesson: Headings serve as navigation landmarks. AI can jump to 'Features' or 'Installation' sections without reading everything. This speeds processing and improves accuracy — reducing rework and clarification cycles.",
      studyNote: "This is why professional documentation standards enforce strict heading hierarchy. Both humans (using assistive technology) and AI benefit from well-structured headings."
    },
    {
      id: 19,
      question: "What is the complete Validation Checklist for headings in the Task Tracker App specification?",
      options: { A: "Just check there's a Level 1 heading", B: "Exactly ONE Level 1 (#), Four Level 2 (##) sections, Four Level 3 (###) under Features, no skipped levels, each heading describes its section content", C: "Any number of headings at any level is acceptable", D: "Only Level 2 and Level 3 headings are needed" },
      correct: "B",
      explanation: "Complete checklist: (1) Exactly ONE Level 1 heading (# Task Tracker App), (2) Four Level 2 headings (## Problem, ## Features, ## Expected Output, ## Installation), (3) Four Level 3 under Features (### Add Tasks, etc.), (4) No skipped levels, (5) Each heading describes its content.",
      studyNote: "This 5-point checklist is the quality gate for heading structure. If any item fails, the specification has structural issues that will hurt AI code generation quality."
    },
    {
      id: 20,
      question: "Why is heading hierarchy important for ACCESSIBILITY, beyond just AI comprehension?",
      options: { A: "Accessibility is only about colors and fonts", B: "Screen readers use heading levels to help visually impaired users navigate documents — skipping levels breaks their ability to understand document structure", C: "Heading hierarchy has no accessibility impact", D: "Only Level 1 and Level 2 matter for accessibility" },
      correct: "B",
      explanation: "Proper heading hierarchy is essential for accessibility: screen readers use heading levels to help visually impaired users navigate. Expert insight: when you skip levels, both humans with assistive technology AND AI parsing tools lose critical structural information.",
      studyNote: "This dual benefit (accessibility + AI) is why professional documentation standards enforce heading hierarchy. It's not just a style preference — it's a technical requirement for both human and machine parsing."
    },

    // LESSON 3: Lists
    {
      id: 21,
      question: "What is the Markdown syntax for creating an unordered (bullet) list item?",
      options: { A: "* item OR - item OR + item (dash, asterisk, or plus followed by a space)", B: "1. item (numbered)", C: "• item (bullet character)", D: "> item (blockquote)" },
      correct: "A",
      explanation: "Unordered lists use dash (-), asterisk (*), or plus (+) followed by a space. All three produce the same bullet point. Pick one style and use it consistently throughout your document.",
      studyNote: "Tip: pick dash (-) as your standard — it's the most common in professional specifications and AGENTS.md files. Never mix - and * in the same document."
    },
    {
      id: 22,
      question: "What is the key decision rule for choosing between ordered vs unordered lists?",
      options: { A: "Use ordered lists for short lists, unordered for long lists", B: "Ask: 'Does ORDER MATTER?' — YES = ordered (numbered) list. NO = unordered (bullet) list.", C: "Always use numbered lists for specifications", D: "Use bullet lists when you have more than 5 items" },
      correct: "B",
      explanation: "The fundamental rule: Does order matter? Features can be implemented in any order → bullet list. Installation steps must happen in sequence → numbered list. Using ordered lists for features implies false dependencies.",
      studyNote: "Why this matters for AI: ordered lists communicate dependencies to AI. When AI sees ordered installation steps, it knows step 2 depends on step 1. This prevents AI from generating out-of-sequence scripts."
    },
    {
      id: 23,
      question: "What is Markdown Numbering Behavior that every AI developer should know?",
      options: { A: "Markdown always auto-numbers starting from 1", B: "Markdown auto-numbers based on the FIRST number in the list — if you start with 11, next items render as 12, 13, 14 regardless of what you type", C: "You must number items manually; Markdown doesn't auto-number", D: "Markdown randomly assigns numbers to list items" },
      correct: "B",
      explanation: "If your first item is '11.' then '2.' and '3.' will render as 12 and 13. This can confuse AI agents reading the source file directly (not rendered HTML). Always use correct sequential numbers (1. 2. 3.) in raw Markdown.",
      studyNote: "For AI-native development: AI agents often read the SOURCE file, not the rendered HTML. Always use correct sequential numbers in your raw Markdown to avoid confusing AI parsers."
    },
    {
      id: 24,
      question: "What is the correct approach for creating nested lists in Markdown?",
      options: { A: "Use Tab key to indent", B: "Indent with 2 spaces for sub-items: '- Main feature' then '  - Sub-feature A' (2 spaces before the dash)", C: "Use HTML <ul> and <li> tags", D: "Nested lists are not supported in Markdown" },
      correct: "B",
      explanation: "Nested lists use 2-space indentation: '- Main feature' followed by '  - Sub-feature A' (2 spaces). This creates the parent-child relationship for complex specifications.",
      studyNote: "Pro-Tip: Use nested lists for sub-requirements instead of creating more Level 3 headings. Rule of thumb: use headings for major sections, nested lists for details within a section."
    },
    {
      id: 25,
      question: "Mistake 2 in list usage: using ordered lists for features. Why is this wrong?",
      options: { A: "Ordered lists are too long to type", B: "Features usually have no required sequence — numbering them implies false dependencies. Using '1. Dark mode, 2. Export to PDF' implies dark mode must be built before export.", C: "Ordered lists render incorrectly for features", D: "There is no problem with using ordered lists for features" },
      correct: "B",
      explanation: "Feature list with numbered items implies a required sequence (implement in this order). Features are usually independent and can be built in any order. Bullet points communicate: 'these are parallel capabilities, not a sequence.'",
      studyNote: "Professional specifications use list type as semantic information: unordered = parallel capabilities (can develop independently), ordered = sequential steps (each depends on previous). This shapes how AI architectures the code."
    },
    {
      id: 26,
      question: "Mistake 3 in list usage: using bullet lists for installation steps. Why does this cause problems?",
      options: { A: "Bullet lists cannot contain commands", B: "Installation steps have a required sequence — you MUST install Python before installing packages. Bullet points suggest any order is fine, leading AI to generate wrong sequence scripts.", C: "Bullet lists are too informal for installation", D: "There is no problem with bullet lists for installation" },
      correct: "B",
      explanation: "Installation has hard dependencies: you can't install packages before Python exists, can't run the program before installing packages. Unordered bullets imply any order is fine. Numbered list communicates the required sequence explicitly.",
      studyNote: "Expert insight: ordered lists communicate DEPENDENCIES to AI agents. AI knows it can't run step 4 before step 3 completes. This prevents AI from generating incorrect workflows where steps run out of order."
    },
    {
      id: 27,
      question: "What is the correct note about blank lines before lists in some Markdown parsers?",
      options: { A: "Always put a blank line after every list item", B: "Some parsers require a blank line BEFORE the list to render correctly — if your list isn't rendering, add a blank line above it", C: "Never put blank lines near lists", D: "Blank lines break list rendering" },
      correct: "B",
      explanation: "Note from the lesson: some Markdown parsers require a blank line before lists to render correctly. If your list isn't rendering as a bullet list, add a blank line above the first list item.",
      studyNote: "This is a CommonMark compatibility note. When in doubt, add a blank line before lists. It's safe and ensures compatibility across all Markdown renderers."
    },
    {
      id: 28,
      question: "What does 'semantic information' mean when the lesson says professional specifications use list type as semantic information?",
      options: { A: "List type only affects visual appearance", B: "The choice of ordered vs unordered list TYPE communicates MEANING to AI — unordered = parallel/independent, ordered = sequential/dependent. AI uses this to make architectural decisions.", C: "Semantic information is only for humans", D: "All lists communicate the same semantic information" },
      correct: "B",
      explanation: "List TYPE is meaning, not just style: Unordered = 'these items are parallel capabilities, can be developed independently (modular architecture).' Ordered = 'these steps are sequential, each depends on previous (pipeline architecture).' AI uses this for code structure decisions.",
      studyNote: "This is why choosing the right list type matters: you're not just formatting — you're communicating architectural intent. Wrong list type → AI makes wrong architectural decisions."
    },
    {
      id: 29,
      question: "What is the complete Part 2 (Lists) Validation Checklist for the Task Tracker App?",
      options: { A: "Just verify lists exist", B: "Feature descriptions use unordered (-) lists, Installation uses ordered (1. 2. 3.), each item has space after - or number, features have no specific order, installation steps must be sequential, Problem section is a paragraph (not a list)", C: "All items use numbered lists", D: "Lists are optional and not checked" },
      correct: "B",
      explanation: "Complete validation: (1) Features use unordered lists, (2) Installation uses ordered list, (3) Space after dash/number, (4) Features could be reordered without changing meaning, (5) Installation has required sequence, (6) Problem is prose paragraph (not a list).",
      studyNote: "The Problem/Context section should be a paragraph describing the situation — not a list. Lists are for items; paragraphs are for explanations and context."
    },
    {
      id: 30,
      question: "How should you handle sub-requirements within a feature — more Level 3 headings or nested lists?",
      options: { A: "Always use more Level 3 headings for sub-requirements", B: "Use NESTED LISTS (indent 2 spaces) for sub-requirements within a feature section — reserve headings for major sections, lists for details within sections", C: "Sub-requirements don't need any special formatting", D: "Use a separate document for sub-requirements" },
      correct: "B",
      explanation: "Pro-tip from the lesson: if a feature has sub-requirements, use nested lists (2-space indent) instead of more Level 3 headings. Rule: use headings for major sections, nested lists for details within sections. If you find 10+ Level 3 headings, consolidate with nested lists.",
      studyNote: "Example: ### Add Tasks with '- Create tasks with title and description' then '  - Title is required (max 100 characters)' (nested). This is cleaner than ### Add Tasks → #### Title Requirements → #### Description Rules."
    },

    // LESSON 4: Code Blocks
    {
      id: 31,
      question: "What Markdown syntax creates a 'fenced code block' for multiple lines?",
      options: { A: "Single backtick before and after the code", B: "Triple backticks (```) before and after the code — type ```, press Enter, type code, press Enter, type ```", C: "Indent each line with 4 spaces", D: "<code> tags around the content" },
      correct: "B",
      explanation: "Triple backticks (```) create fenced code blocks. Everything between the opening ``` and closing ``` displays exactly as typed — no Markdown formatting applied. Used for multi-line code, expected output, and examples.",
      studyNote: "Key detail: the content inside a fenced code block preserves ALL formatting — every space, every character appears exactly as typed. This is why code blocks are used for showing exact expected output."
    },
    {
      id: 32,
      question: "What are language tags in fenced code blocks and what is the most important one for AI?",
      options: { A: "Decorative labels with no functional purpose", B: "Language tags (e.g., ```python, ```bash, ```text) go after opening backticks to specify code type — they enable syntax highlighting AND tell AI which language to generate/follow rules for", C: "Language tags are optional and have no effect", D: "Language tags only work in GitHub" },
      correct: "B",
      explanation: "Language tags are placed right after opening triple backticks: ```python, ```bash, ```text. They: (1) enable syntax highlighting, (2) tell AI which language interpreter to use, (3) specify which syntax rules apply. Wrong tag → AI generates wrong language syntax.",
      studyNote: "Common language tags: python (Python code), bash (terminal commands), text (plain output, no code), typescript (TypeScript), json (data formats), yaml (config files). Always use the correct tag."
    },
    {
      id: 33,
      question: "What is the key distinction between LISTS and CODE BLOCKS — when do you use each?",
      options: { A: "Lists are for long content; code blocks for short content", B: "Lists organize ideas into readable items (describe WHAT software does). Code blocks preserve exact formatting (show WHAT IT LOOKS LIKE when running). Use lists to describe, code blocks to show.", C: "They are interchangeable", D: "Code blocks are only for Python" },
      correct: "B",
      explanation: "Core distinction: Lists organize ideas → describe what features do ('Mark tasks as complete'). Code blocks preserve exact formatting → show what the program actually prints ('Your Tasks:\\n1. Buy groceries [Pending]'). Lists describe; code blocks demonstrate.",
      studyNote: "If you want AI to know what output format to generate, show it in a code block with the 'text' language tag. Without a code block showing expected output, AI guesses what format to use."
    },
    {
      id: 34,
      question: "What is Markdown INLINE code (single backtick) and when should you use it vs fenced blocks?",
      options: { A: "Inline code is just stylistic — no functional difference from regular text", B: "Single backticks wrap short code references IN sentences (variable names, commands, file names). Fenced blocks (triple backticks) for multi-line code or full expected output.", C: "Inline code is for Python only", D: "Inline code blocks create links" },
      correct: "B",
      explanation: "Single backtick `code` = inline code for: command names (python, git), variable names (user_name), file names (README.md), function names (get_user()). Triple backtick blocks = multi-line code, program output, full code examples.",
      studyNote: "The 'semantic anchoring' benefit: wrapping `python tracker.py` in backticks tells AI 'this is a literal string, not a word to translate or summarize.' Prevents AI from paraphrasing commands."
    },
    {
      id: 35,
      question: "What is Mistake 1 in code blocks — 'Forgetting Closing Backticks' — and what happens?",
      options: { A: "The code block disappears", B: "Everything after the opening ``` becomes part of the code block (including surrounding text) until the next ``` is found — breaking your entire document structure", C: "It creates a syntax error that stops rendering", D: "The file cannot be saved" },
      correct: "B",
      explanation: "Forgetting the closing ``` is critical: all content after the opening ``` becomes code block content until Markdown finds the next ```. This breaks your entire document — headings, lists, and all subsequent text render as code instead of formatted Markdown.",
      studyNote: "Always close your code blocks. When writing complex specs, check: does every opening ``` have a closing ```? Unclosed code blocks are one of the most common Markdown bugs."
    },
    {
      id: 36,
      question: "Why does using the WRONG language tag (e.g., tagging Python code as 'text') cause problems?",
      options: { A: "The wrong tag causes a syntax error", B: "AI is sensitive to language tags — tagging Python as 'text' makes AI ignore Python syntax rules and PEP 8 standards, potentially generating incorrectly formatted or structured code", C: "Wrong tags prevent the file from saving", D: "Wrong tags only affect visual syntax highlighting, not AI behavior" },
      correct: "B",
      explanation: "AI agents use language tags to determine: which interpreter syntax applies, which libraries are available, which coding conventions to follow. 'text' tag → AI treats content as plain output, not code. 'python' tag → AI knows to follow Python 3 syntax, PEP 8 standards.",
      studyNote: "Expert insight: language tags tell AI which language interpreter to use, which libraries might be available, and which syntax rules apply. Wrong tag = wrong code generation."
    },
    {
      id: 37,
      question: "What is 'specification by example' and why are code blocks essential for it?",
      options: { A: "Giving AI examples of what you don't want", B: "Showing exact expected output in a fenced code block — that output becomes the acceptance test. Did the generated code produce EXACTLY this output? This reduces ambiguity dramatically.", C: "Providing multiple versions of the specification", D: "Specification by example is a different methodology unrelated to Markdown" },
      correct: "B",
      explanation: "Expert insight: code blocks serve as executable documentation. When you show expected output in a fenced code block, that becomes the acceptance test. Concrete examples are easier to understand than abstract descriptions — everyone (human and AI) can see exactly what 'correct' looks like.",
      studyNote: "Practical application: include edge cases in your code blocks (like empty states, error messages). If you show what 'no tasks' looks like as a code block, AI knows to handle that case in generated code."
    },
    {
      id: 38,
      question: "What is the proper way to show INSTALLATION COMMANDS in a specification (inline vs fenced)?",
      options: { A: "Inline backticks for every installation command", B: "Multi-step installation uses ORDERED LIST with inline backticks for each command: '1. Navigate to folder: `cd task-tracker`' '2. Run program: `python tracker.py`'", C: "A single fenced bash block for all installation steps", D: "Plain text with no special formatting" },
      correct: "B",
      explanation: "Best practice: ordered list (for sequence) + inline backticks for each command. This gives you: the sequence (ordered list), the exact commands (inline code), and the context (the surrounding text explains what each step does).",
      studyNote: "The combination is powerful: ordered list communicates required sequence, inline code communicates exact literal commands, surrounding text provides human context. All three work together."
    },
    {
      id: 39,
      question: "Part 3 (Code Blocks) Validation Checklist — what must your specification have?",
      options: { A: "Just one code block anywhere in the document", B: "At least one fenced code block with 'text' tag in Expected Output, blocks show actual program output (not descriptions), installation uses inline code, all blocks have opening AND closing ```, output is specific", C: "Code blocks are optional in specifications", D: "Code blocks should only show Python code" },
      correct: "B",
      explanation: "Complete checklist: (1) Expected output has fenced code block with 'text' tag, (2) Shows actual output (not 'menu appears'), (3) Installation commands use inline code, (4) All blocks have closing ```, (5) Output is specific including edge cases.",
      studyNote: "Specific output means: show the actual menu text, actual task format ('1. Buy groceries [Pending] - Due: 2025-11-08'), and empty states ('No tasks yet. Use option 1 to add a task.')."
    },
    {
      id: 40,
      question: "What is the 'Quadruple Backticks' documentation tip mentioned in the lesson?",
      options: { A: "Using four backticks creates larger code blocks", B: "When writing documentation that SHOWS code block syntax (examples containing triple backticks), use QUADRUPLE backticks (````) to wrap the outer block to prevent inner ``` from closing it", C: "Quadruple backticks are used for very important code", D: "This tip is irrelevant to practical Markdown" },
      correct: "B",
      explanation: "When writing documentation that shows Markdown syntax examples (like this chapter does), you need quadruple backticks ```` to wrap examples that contain triple backticks ``` — otherwise the inner backticks close your outer block prematurely.",
      studyNote: "You'll encounter this when writing CLAUDE.md files that contain Markdown examples, or when creating Skill documentation that shows code block syntax. Use ```` to wrap examples with ``` inside them."
    },

    // LESSON 5: Links and Images
    {
      id: 41,
      question: "What is the correct Markdown syntax for creating a link?",
      options: { A: "(link text)[url]", B: "[link text](url) — square brackets for text, parentheses for URL, no space between them", C: "<a href='url'>link text</a>", D: "link text → url" },
      correct: "B",
      explanation: "Markdown link syntax: [link text](url). Square brackets contain what the reader sees and clicks. Parentheses contain the destination URL. No space between ] and (. Example: [Python documentation](https://docs.python.org/)",
      studyNote: "Memory trick: Think [what you see](where you go). The visible text is in square brackets, the destination is in parentheses."
    },
    {
      id: 42,
      question: "What is the most common mistake with link text that beginners make?",
      options: { A: "Using too many words in link text", B: "Using vague link text like 'click here' or 'link' — AI uses link text to understand what the destination provides WITHOUT following the link. 'Python documentation' gives context; 'click here' provides zero context.", C: "Capitalizing link text", D: "Using spaces in link text" },
      correct: "B",
      explanation: "Vague link text ([click here](https://docs.python.org)) gives AI no information about the destination. Descriptive link text ([Python documentation](https://docs.python.org)) tells AI it's a language reference. AI uses link text as context even when it can't follow the link.",
      studyNote: "Expert insight: links in specifications serve as 'context anchors' for AI agents. When you link to library documentation, you tell AI 'this is the authoritative source for how this works.'"
    },
    {
      id: 43,
      question: "What is the common mistake 'Spaces in URLs Break Links'?",
      options: { A: "URLs can always have spaces", B: "URLs with spaces (https://docs.python.org/3/ reference guide) break the link. Use clean URLs without spaces OR encode spaces as %20. Always prefer clean URLs.", C: "Spaces in URLs only matter on mobile", D: "URL spaces only affect visual rendering, not functionality" },
      correct: "B",
      explanation: "[Wrong link](https://docs.python.org/3/ reference guide) won't work because the space breaks the URL. Fix: use a clean URL without spaces: [Python reference](https://docs.python.org/3/reference/)",
      studyNote: "In professional documentation, always find clean URLs without spaces. URL encoding (%20) is a fallback. Most official documentation URLs are clean (no spaces)."
    },
    {
      id: 44,
      question: "What is the Markdown syntax for embedding an IMAGE vs creating a LINK — and what's the one difference?",
      options: { A: "They use completely different syntax", B: "Images add an exclamation mark (!) at the start: ![alt text](image-url). Links have no !: [link text](url). The ! means 'display content here' rather than 'navigate to this location'.", C: "Images use parentheses, links use brackets", D: "Images require HTML; Markdown can't embed images" },
      correct: "B",
      explanation: "Quick rule: [text](url) = Take me THERE (clickable link). ![text](url) = Show it HERE (embedded image). The exclamation mark is the only difference syntactically, but it changes behavior completely.",
      studyNote: "Memory trick: ! = 'display!' — the exclamation shows enthusiasm for displaying content inline. Without !, Markdown creates a navigation link instead."
    },
    {
      id: 45,
      question: "Why should alt text for images in specifications be DESCRIPTIVE rather than generic?",
      options: { A: "Descriptive alt text is only for accessibility requirements", B: "Dual purpose: (1) Accessibility for screen readers, (2) When AI reads Markdown as text (not visually), it relies on alt text for image context. 'Task list showing 3 pending items' is better than 'screenshot'.", C: "Generic alt text is always better for AI", D: "Alt text has no impact on AI processing" },
      correct: "B",
      explanation: "Expert insight: modern AI is multimodal and CAN see images. BUT in text-based workflows (reading spec files), AI only sees the alt text and filename. Write alt text that works for both scenarios: accessibility AND AI context.",
      studyNote: "Write alt text that describes what the image SHOWS, not what it IS. 'Task Tracker main menu showing 5 options' is better than 'screenshot' or 'menu image'."
    },
    {
      id: 46,
      question: "What are the two types of image sources and which is recommended for beginners?",
      options: { A: "Only online images are supported in Markdown", B: "Option 1: Online images (direct URL from web) — easiest for beginners. Option 2: Local images in project folder (relative path like ./images/screenshot.png). Beginners: start with online URLs.", C: "Only local images work in specifications", D: "Images must be embedded as base64 data" },
      correct: "B",
      explanation: "Online: ![Python logo](https://www.python.org/static/logo.png). Local: ![App screenshot](./images/screenshot.png). Beginners start with online URLs — no setup required. Local images needed when AI generates diagrams and saves them to your project.",
      studyNote: "In AI-native development, AI agents often create images (diagrams, charts) and save them locally. Knowing the local path syntax (./images/name.png) prepares you for when AI generates and references images in your project."
    },
    {
      id: 47,
      question: "What is BOLD emphasis syntax and when should you use it in specifications?",
      options: { A: "Single asterisk: *text* — use for critical requirements", B: "Double asterisk: **text** OR double underscore: __text__ — use for critical requirements, warnings, and key terms that MUST NOT be missed", C: "Triple asterisk: ***text*** — use for bold", D: "# text — use bold for headings" },
      correct: "B",
      explanation: "Bold (**text** or __text__) is for critical requirements, warnings, and key terms. Italic (*text* or _text_) is for optional items and definitions. Bold italic (***text***) for absolute requirements like ***Never*** store passwords in plain text.",
      studyNote: "Expert insight: emphasis helps AI understand PRIORITY. When AI sees '**must**' vs '*recommended*', it can distinguish hard requirements from nice-to-haves. Use bold for requirements that cause implementation failure if missed."
    },
    {
      id: 48,
      question: "What is Reference-Style Links and when is it useful?",
      options: { A: "Links that reference other sections in the same document", B: "Defining links separately at the bottom: '[python]: https://docs.python.org' then using '[Python docs][python]' in text — keeps text clean for documents with many links", C: "Links that reference the author of the specification", D: "Reference-style links are deprecated and should not be used" },
      correct: "B",
      explanation: "Reference-style links: define '[python]: https://docs.python.org' at document bottom, then use '[Python documentation][python]' in text. Keeps inline text clean when documents have many links. Optional but useful for long documentation.",
      studyNote: "This is an advanced Markdown technique used in long README files and documentation sites. For simple specifications, inline links [text](url) are cleaner and more readable."
    },
    {
      id: 49,
      question: "How do Markdown NEWLINES work differently than most text editors?",
      options: { A: "Every new line creates a new paragraph", B: "A SINGLE newline doesn't create a new paragraph — you need a BLANK LINE (double newline) to separate paragraphs. Single newline just joins lines.", C: "Two spaces create newlines", D: "Markdown ignores all newlines" },
      correct: "B",
      explanation: "Markdown newlines: 'Line one.\\nLine two.' renders as 'Line one. Line two.' (same paragraph). 'Line one.\\n\\nLine two.' renders as two separate paragraphs. You need a blank line (empty line) between paragraphs.",
      studyNote: "This catches many beginners: adding a single Enter after a sentence and expecting a new paragraph. Always use double Enter (blank line) to create paragraph breaks in your specifications."
    },
    {
      id: 50,
      question: "How do you ESCAPE special Markdown characters when you want them to appear literally?",
      options: { A: "Use HTML entities like &amp;", B: "Use backslash (\\) before the character: \\* = literal asterisk, \\# = literal hash, \\[ = literal bracket. Without escape, these trigger Markdown formatting.", C: "Use quotes around the character", D: "Special characters cannot be escaped in Markdown" },
      correct: "B",
      explanation: "Backslash escapes special characters: \\* shows a literal asterisk (without making italic/bold), \\# shows a literal hash (without making a heading), \\[ shows a literal bracket (without starting a link).",
      studyNote: "Common characters to escape: \\* (asterisk), \\# (hash), \\[ and \\] (brackets), \\\\ (backslash itself). You'll need this when writing specifications that reference Markdown syntax directly."
    },

    // Mixed/Applied Questions
    {
      id: 51,
      question: "What is the complete structure of a professional Task Tracker App specification after all 5 lessons?",
      options: { A: "Just a title and feature list", B: "# Title → ## Problem (prose) → ## Features (### subsections with bullet lists) → ## Expected Output (code blocks with 'text' tag) → ## Installation (ordered list with inline code) → ## Resources (links)", C: "A single long paragraph describing everything", D: "Only headings with no content" },
      correct: "B",
      explanation: "Complete specification structure after all 5 lessons: Heading hierarchy → Feature lists (unordered) → Installation steps (ordered with inline code) → Expected output (fenced code blocks) → Resource links → Images for visual context. All elements work together.",
      studyNote: "The Task Tracker App is a complete running example showing all 5 Markdown elements working together. This is what 'a complete specification that an AI agent can implement' looks like."
    },
    {
      id: 52,
      question: "Why is Markdown described as having 'dual nature' that makes it powerful for AI-native development?",
      options: { A: "It works in two programming languages", B: "It is simultaneously human-readable (no special software needed, plain text) AND machine-parseable (AI extracts meaning from structure). Unlike Word docs (not plaintext) or raw HTML (hard to read).", C: "It has both light and dark mode", D: "It works on both desktop and mobile" },
      correct: "B",
      explanation: "Markdown's dual nature: (1) Humans can read it without special software — just plain text with light syntax, (2) Machines (AI) can parse it and extract structure and meaning. This is why it's the universal format for specifications, documentation, and AI communication.",
      studyNote: "Contrast: Word docs are human-readable but not plaintext (binary format, not version-control friendly). Raw HTML is machine-parseable but hard for humans to read. Markdown hits the perfect middle."
    },
    {
      id: 53,
      question: "What happens when you show expected output in a code block vs just describing it in text?",
      options: { A: "No practical difference — AI understands both equally", B: "Code block shows EXACT format → AI generates code to match that exact output format. Text description → AI guesses format. Example: 'Hello! The time is 14:30:00' vs 'greet user and show time' produce dramatically different outputs.", C: "Code blocks are only for human readers", D: "Text descriptions are always better than code blocks" },
      correct: "B",
      explanation: "From the lesson: 'Hello, World!' spec without code block → AI might generate 'Hello' or 'Greetings, human.' or 'Hello! Time: 2:30pm'. With code block showing exact format → AI knows exactly what output to produce. The code block IS the acceptance test.",
      studyNote: "Practical tip: always include edge cases in your Expected Output code blocks. Empty states, error messages, and boundary conditions shown as code blocks tell AI to handle those cases."
    },
    {
      id: 54,
      question: "What is the relationship between Markdown specifications and the SDD (Spec-Driven Development) methodology from Chapter 12?",
      options: { A: "They are unrelated topics", B: "Markdown IS the language of SDD specifications — SDD says 'write specifications first,' Markdown is HOW you write those specifications. Markdown structure = Intent Layer feeding SDD's Plan → Implement → Validate cycle.", C: "SDD uses a different format than Markdown", D: "Markdown replaces SDD" },
      correct: "B",
      explanation: "Markdown is the implementation language of SDD: SDD's Phase 1 (Specify) = writing Markdown with Intent, Success Criteria, Constraints, Non-Goals. SDD's Phase 3 (Plan) = Markdown with architecture sections. Markdown structure makes specifications executable.",
      studyNote: "Connection: Chapter 12's SDD phases (Specify → Clarify → Plan → Tasks → Implement → Validate) are all written in Markdown. Chapter 13 teaches you the syntax. Chapter 16 teaches you the full SDD workflow with Claude Code."
    },
    {
      id: 55,
      question: "What is the Markdown syntax for ITALIC text and when is it appropriate in specifications?",
      options: { A: "**text** — for all emphasis", B: "*text* or _text_ — for optional items, definitions, and slight emphasis. Use when something is worth noting but not critical to implementation.", C: "~~text~~ — for italic", D: "`text` — for italic code" },
      correct: "B",
      explanation: "Italic: *text* or _text_. Use for: optional items ('*optional* configuration section'), definitions, slight emphasis. Contrast with bold (**text**) for critical requirements. And inline code (`text`) for commands and variable names.",
      studyNote: "Emphasis table: **bold** = critical requirements and warnings, *italic* = optional items and definitions, ***bold italic*** = absolute requirements, `code` = literal commands, file names, variables."
    },
    {
      id: 56,
      question: "What is the core insight about the Problem section in a specification — should it be a list or prose?",
      options: { A: "Always use a bullet list for the Problem section", B: "Problem/Context sections should be PROSE (1-2 sentence paragraph) describing what problem the app solves — not a list. Lists are for items; paragraphs are for explanation and context.", C: "Problem sections should use numbered lists", D: "Problem sections should use code blocks" },
      correct: "B",
      explanation: "The Problem section explains WHY this software is needed — that's narrative context, not a list of items. One or two clear sentences: 'Users need a simple way to track daily tasks without complicated software.' Lists are for what, prose is for why.",
      studyNote: "This is Part 2 Validation point 6: 'Problem section is a paragraph (not a list).' Prose explains context; lists enumerate items. Wrong section type → AI misunderstands the purpose of the software."
    },
    {
      id: 57,
      question: "What does a properly structured ## Resources section with links look like?",
      options: { A: "Just paste URLs without any formatting", B: "Bullet list with descriptive links: '- [Python Official Documentation](https://docs.python.org/) - Language reference' '- [Python File I/O Tutorial](url) - For saving tasks to file'", C: "Numbered list of links", D: "A fenced code block containing URLs" },
      correct: "B",
      explanation: "Resources section: unordered list, each item is a descriptive link plus a brief description of what the resource provides. Pattern: [Descriptive Name](url) - Brief description of purpose. The description helps AI understand what the resource is for.",
      studyNote: "Why add a description after the link? When AI reads your spec as text and can't follow links, the description tells AI what that resource is for — like an inline tooltip that provides context."
    },
    {
      id: 58,
      question: "What is the 'Mistake: Overusing Bold' that the lesson warns against?",
      options: { A: "Bold slows down page loading", B: "If everything is bold, nothing stands out — bold loses its semantic meaning. Reserve bold for truly critical items (3-5 per document maximum) or it becomes visual noise.", C: "Bold is not allowed in specifications", D: "Bold cannot be combined with other formatting" },
      correct: "B",
      explanation: "Bold overuse destroys its purpose: if every other sentence is bold, AI can't distinguish 'critical requirement' from 'mildly important note.' Reserve bold for items where missing implementation would cause failure or security issues.",
      studyNote: "Practical guideline: if you have more than 5-7 bold phrases in a specification, review and reduce. Only the most critical requirements should be bold. Use heading levels and list structure for organization instead."
    },
    {
      id: 59,
      question: "What is 'Mistake: Using Emphasis Instead of Structure' that the lesson identifies?",
      options: { A: "Using italic instead of bold", B: "Bolding entire sentences to make them stand out — instead, use headings or callouts. Emphasis (bold/italic) is for WORDS within sentences, not for creating document structure.", C: "Using too little emphasis", D: "Using emphasis in code blocks" },
      correct: "B",
      explanation: "If you find yourself bolding entire sentences to make them stand out, that's a signal to use a heading (## Important Note) or create a dedicated section. Emphasis is for individual words and short phrases within sentences, not for structural organization.",
      studyNote: "This connects back to Lesson 2 (Headings): structure comes from headings, not from emphasis. Use the right tool for the job: headings for structure, lists for enumeration, emphasis for priority within sentences."
    },
    {
      id: 60,
      question: "How does 'specification by example' in code blocks connect to the broader AIDD philosophy?",
      options: { A: "It's unrelated to AIDD philosophy", B: "Concrete examples (code blocks showing exact output) eliminate ambiguity — they ARE the acceptance tests. This reflects AIDD's core: 'clear specifications drive precise AI execution.' Vague specs → 5 iterations; concrete specs → 1-2 iterations.", C: "Examples slow down AI development", D: "Examples are only useful for human readers" },
      correct: "B",
      explanation: "From Lesson 4 Expert Insight: code blocks showing expected output become 'the acceptance test — did the generated code produce exactly this output?' This directly implements SDD's Core Equation: Clear Specification + AI = 1-2 iterations of refinement.",
      studyNote: "This is the ultimate purpose of Chapter 13: learning to write specifications so clear and concrete that AI needs only 1-2 iterations to get it right. Every Markdown element you learned serves this goal."
    },

    // Final 40 questions covering all concepts with different angles
    {
      id: 61,
      question: "What is 'Markdown as Pillar 2' in the Nine Pillars of AIDD from Chapter 12?",
      options: { A: "Markdown is Pillar 5 (Linux Universal Dev Environment)", B: "Markdown is Pillar 2 — 'Markdown as Programming Language' — where Markdown-formatted natural language specifications become executable source code for AI agents", C: "Markdown is not one of the Nine Pillars", D: "Markdown is Pillar 7 (Specification-Driven Development)" },
      correct: "B",
      explanation: "In Chapter 12's Nine Pillars: Pillar 2 = 'Markdown as Programming Language.' The methodology explained in Chapter 13 is the implementation of Pillar 2. Markdown specifications are the 'source code' that directs AI implementation.",
      studyNote: "The Nine Pillars connection: Pillar 2 (Markdown) enables Pillar 7 (SDD) which depends on Pillar 1 (AI CLI Agents) to execute. Understanding Chapter 13 is understanding how Pillar 2 works in practice."
    },
    {
      id: 62,
      question: "What does the specification 'Non-Goals' section do and why is it important in Markdown specs?",
      options: { A: "It lists what the project failed to achieve", B: "It explicitly states what is NOT being built in this phase — prevents scope creep and gives AI clear boundaries for implementation. 'Social login — Phase 2' tells AI to NOT implement that feature.", C: "Non-Goals section is optional decoration", D: "It lists rejected feature requests" },
      correct: "B",
      explanation: "Non-Goals prevent scope creep and give AI explicit boundaries. Without Non-Goals, AI might 'helpfully' implement features you didn't want. With Non-Goals, AI knows: 'Social login is explicitly excluded — don't implement it.'",
      studyNote: "From SDD in Chapter 12: Non-Goals create a policy. When someone asks 'should we add X?' you say 'That's in our Non-Goals for Phase 1.' This applies equally to AI agents — give them the same clear boundaries."
    },
    {
      id: 63,
      question: "What is the CommonMark specification and why does it matter for AI-native developers?",
      options: { A: "CommonMark is proprietary software for Markdown editing", B: "CommonMark (2014) is the formal specification for Markdown that standardizes behavior across platforms — when Markdown renders differently in different tools, CommonMark is the authoritative reference", C: "CommonMark only applies to GitHub", D: "CommonMark replaced Markdown entirely" },
      correct: "B",
      explanation: "CommonMark (2014) provides the formal specification for Markdown. When different Markdown renderers behave differently, CommonMark is the authority. It's the standard that ensures your specs render consistently across Claude Code, GitHub, documentation sites, and AI tools.",
      studyNote: "When in doubt about Markdown behavior, check the CommonMark specification at commonmark.org. This is especially important when writing CLAUDE.md and AGENTS.md files that must parse correctly across different tools."
    },
    {
      id: 64,
      question: "What is the 'Verification Framework' step 2 ('Ask AI to explain reasoning') protecting against?",
      options: { A: "AI giving too short answers", B: "AI confidently saying 'Yes, that's correct' without actual verification — by asking 'WHY is this correct? Explain your reasoning,' you expose whether AI understood or just pattern-matched", C: "AI responses that are too long", D: "AI refusing to answer questions" },
      correct: "B",
      explanation: "Step 2 protects against AI overconfidence. AI can confidently say 'your spec is clear' without actually checking. By demanding explanation of reasoning, you test whether AI genuinely validated or just agreed. This is a key skill in AI-native development.",
      studyNote: "This verification mindset from Chapter 12 (probabilistic outputs require validation) applies to Chapter 13: don't trust AI's 'looks good' — ask it to IMPLEMENT the spec. If output doesn't match intent, the spec wasn't clear."
    },
    {
      id: 65,
      question: "Why is it important that Markdown is 'version-control friendly' for AI-native development?",
      options: { A: "Version control is only needed for code, not specifications", B: "Markdown is plain text — git can track changes line-by-line, show exactly what changed in specifications over time, and compare versions. This makes spec evolution transparent and reviewable.", C: "Markdown is the only format that works with git", D: "Version control has no relationship to Markdown" },
      correct: "B",
      explanation: "Markdown's plain text nature makes it git-friendly: every change to a specification is tracked line-by-line, diffable, and reversible. This is why GitHub README.md files are standard — developers can see exactly how documentation evolved.",
      studyNote: "In AIDD: your specifications are as important as your code. Both should be version-controlled. Markdown enables this seamlessly — changes to CLAUDE.md, AGENTS.md, and spec files are all tracked in git."
    },
    {
      id: 66,
      question: "What does the lesson mean by 'This chapter teaches you to COLLABORATE with AI, not memorize every Markdown feature'?",
      options: { A: "You don't need to learn Markdown at all", B: "The goal is understanding HOW Markdown helps AI understand your intent (the WHY) so you can use it effectively — not memorizing every syntax detail. AI can help with syntax; YOU provide clear intent.", C: "Memorization is more important than understanding", D: "AI will always memorize Markdown for you" },
      correct: "B",
      explanation: "Chapter 13 teaches Markdown as a specification language for AI collaboration, not just a formatting system. Understanding WHY structure helps AI (attention mechanism, semantic parsing) enables you to make good specification decisions even for new situations.",
      studyNote: "This connects to the orchestrator role from Chapter 12: your value is providing clear intent and direction. AI handles syntax details. Your job is writing specifications clear enough that AI can implement them correctly."
    },
    {
      id: 67,
      question: "What is the significance of the WEATHER APP unstructured vs structured comparison in Lesson 1?",
      options: { A: "It shows that longer specs are always better", B: "It demonstrates concretely: structured spec → AI generated ALL 4 features + user flow + error handling. Unstructured paragraph → AI generated only temperature, missing 3 features. Same requirements, dramatically different output.", C: "It shows weather apps are easier to build", D: "It demonstrates that AI always fails with unstructured input" },
      correct: "B",
      explanation: "The weather app comparison is the core evidence for why structure matters: unstructured → missing humidity, wind speed, error handling. Structured → all 4 features, complete user flow, error handling. Same words, different organization = dramatically different AI output.",
      studyNote: "This is the primary motivation for all of Chapter 13. Every Markdown technique (headings, lists, code blocks, links) serves the same goal: structuring specifications so AI can generate complete, accurate implementations."
    },
    {
      id: 68,
      question: "What does heading Level 2 (##) represent in a specification document and how many should a typical spec have?",
      options: { A: "Level 2 is for subsections and there should be dozens", B: "Level 2 is for MAIN SECTIONS — Problem, Features, Expected Output, Installation, Resources. A typical spec has 4-6 Level 2 sections. These divide the document into its primary areas of concern.", C: "Level 2 is only for the Features section", D: "Level 2 headings are the same as the document title" },
      correct: "B",
      explanation: "Level 2 (##) headings define the main sections of your specification document. Common sections: ## Problem, ## Features, ## Expected Output, ## Installation, ## Resources. 4-6 sections is typical for a simple specification.",
      studyNote: "If you find yourself with 10+ Level 2 sections, consider whether some can be combined or moved to Level 3. A specification with too many main sections lacks clear organization."
    },
    {
      id: 69,
      question: "How does the 'Task Tracker App' running example across Lessons 2-5 demonstrate progressive specification building?",
      options: { A: "Each lesson uses a completely different app", B: "Each lesson adds ONE new element: L2 = headings (structure), L3 = lists (content organization), L4 = code blocks (expected output), L5 = links+images (context). By L5 = complete spec that AI can fully implement.", C: "The Task Tracker App is only used in Lesson 2", D: "Each lesson creates a separate specification" },
      correct: "B",
      explanation: "Progressive building: Lesson 2 (headings only — skeleton), Lesson 3 (add lists — flesh), Lesson 4 (add code blocks — examples), Lesson 5 (add links+images — context). Each lesson adds one layer until you have a complete specification.",
      studyNote: "This progressive approach mirrors professional development: start with structure (headings), add content organization (lists), add concrete examples (code blocks), add supporting context (links/images). Build specifications layer by layer."
    },
    {
      id: 70,
      question: "What is the relationship between AGENTS.md (from Chapter 12) and Markdown specification skills (from Chapter 13)?",
      options: { A: "AGENTS.md and Markdown specs are completely separate topics", B: "AGENTS.md IS a Markdown specification — it uses all the elements from Chapter 13 (headings for sections, code blocks for commands, lists for rules). Learning Chapter 13 teaches you to write effective AGENTS.md files.", C: "AGENTS.md uses a different format than Markdown", D: "Chapter 13 replaces the need for AGENTS.md" },
      correct: "B",
      explanation: "AGENTS.md file structure: # Project (H1) → ## Build Commands (H2) + code blocks for exact commands → ## Code Style (H2) + lists for rules → ## Security (H2) + lists for constraints. All of this is Chapter 13 Markdown skills applied.",
      studyNote: "Chapter 12 taught WHY AGENTS.md exists (counters statelessness). Chapter 13 teaches HOW to write it effectively (using proper Markdown structure). The skills compound directly."
    },
    {
      id: 71,
      question: "What is the difference between using `inline code` vs bold **text** for commands in a specification?",
      options: { A: "They are interchangeable — use either for commands", B: "Inline code (`command`) is for LITERAL STRINGS that must be typed exactly (commands, file names, variable names). Bold (**text**) is for PRIORITY (critical requirements). Never use bold for commands.", C: "Bold is always better for commands", D: "Inline code is only for Python commands" },
      correct: "B",
      explanation: "Inline code = semantic anchoring: tells AI 'this is a literal string, interpret it exactly.' Bold = priority signal: tells AI 'this requirement is critical.' Using bold for commands loses the literal-string semantic; using inline code for emphasis loses the priority signal.",
      studyNote: "Practical test: run `pip install requests` → inline code (exact command to type). **Must** implement authentication → bold (critical requirement). These serve different communication purposes."
    },
    {
      id: 72,
      question: "What does the lesson say about using MULTIPLE Level 1 headings in a specification?",
      options: { A: "Multiple Level 1 headings improve navigation", B: "Using multiple Level 1 headings is WRONG — # is for the document title only (used ONCE at the top). Multiple H1s break the document hierarchy and confuse both human readers and AI parsers.", C: "Multiple Level 1 headings are required for long specs", D: "Level 1 headings can be used freely" },
      correct: "B",
      explanation: "Mistake 2: Multiple Level 1 headings. Wrong: # My App → # Problem → # Features (three H1s). Correct: # My App → ## Problem → ## Features. The Level 1 heading is the document's single root node — there can only be one root.",
      studyNote: "Think of document structure like a tree: one root (H1), main branches (H2), sub-branches (H3). Multiple H1s means multiple root nodes — structurally invalid and confusing."
    },
    {
      id: 73,
      question: "When the lesson says 'AI can see your Markdown spec as a JSON tree,' what does this mean practically?",
      options: { A: "AI converts Markdown to JSON before reading it", B: "AI parses heading hierarchy into a tree structure: H1 = root, H2 = children, H3 = grandchildren. This tree structure lets AI understand document organization programmatically.", C: "JSON tree is only a metaphor with no practical application", D: "AI requires JSON format for all specifications" },
      correct: "B",
      explanation: "Bonus prompt from the lesson: 'Show me how you see this document as a JSON tree.' AI parses Markdown heading hierarchy into a structured tree. H1 → H2 → H3 creates a nested structure that AI can navigate programmatically to find information.",
      studyNote: "This is why the AI Colearning prompt asks AI to 'visualize how you parse the headings' as a JSON tree. It demonstrates that heading structure isn't just visual — it's parsed as structured data by AI."
    },
    {
      id: 74,
      question: "What is the recommended maximum for Markdown heading levels in specifications, and why?",
      options: { A: "Use all 6 levels freely", B: "Maximum 4 levels (H1-H4) in specifications — Levels 5-6 signal over-complexity. If you need 5+ levels, reorganize your document structure.", C: "Only 2 levels (H1 and H2) are needed", D: "There is no maximum; use as many levels as needed" },
      correct: "B",
      explanation: "From the lesson: 'Levels 5-6 (##### and ######): avoid in specifications — if you need these, your document structure is probably too complex.' Maximum of 4 levels. If reaching Level 5, consider reorganizing with lists or separate sections.",
      studyNote: "Rule: if you find yourself at Level 4 or 5 frequently, the specification needs restructuring. Complex specifications should be split into multiple documents or use lists for detail instead of deep heading hierarchies."
    },
    {
      id: 75,
      question: "In Markdown, what is the correct way to create a TASK LIST checkbox (GFM extension)?",
      options: { A: "[ ] Incomplete task and [x] Complete task", B: "- [ ] Incomplete task and - [x] Complete task (dash + space + brackets + space + text)", C: "* [ ] Incomplete task", D: "1. [ ] Incomplete task" },
      correct: "B",
      explanation: "GFM task lists: '- [ ] Incomplete task' (dash + space + empty brackets + space + text) and '- [x] Complete task' (dash + space + x in brackets). These render as interactive checkboxes on GitHub.",
      studyNote: "Task lists (from GFM) are useful in CLAUDE.md and AGENTS.md files for tracking progress. They're one of the extensions that CommonMark base doesn't support — requires GitHub Flavored Markdown."
    },
    {
      id: 76,
      question: "What should you do if your Markdown list is NOT rendering as a bullet list?",
      options: { A: "Delete the list and start over", B: "Add a BLANK LINE above the first list item — some Markdown parsers require a blank line before lists to render correctly", C: "Switch to a different Markdown editor", D: "Use HTML list tags instead" },
      correct: "B",
      explanation: "Note from Lesson 3: some Markdown parsers require a blank line before lists to render correctly. If your list shows as plain text instead of bullet points, add an empty line before the first item.",
      studyNote: "This is a CommonMark compatibility issue. When in doubt, always add a blank line before lists. It's safe, ensures compatibility, and doesn't affect visual output when a blank line is already present."
    },
    {
      id: 77,
      question: "What does the lesson say about the Number of images in a README or specification?",
      options: { A: "More images always improve understanding", B: "Use images STRATEGICALLY — not too many. Guideline: 1 logo/banner at top, 1-2 key screenshots, diagrams only when words aren't enough. Too many images overwhelm the document.", C: "Never use images in specifications", D: "Images should only appear at the end of documents" },
      correct: "B",
      explanation: "Strategic image use: 1 logo/banner at top (branding), 1-2 key screenshots (show the app), diagrams only when words aren't enough (architecture). Embedding 20 screenshots is excessive. Quality over quantity.",
      studyNote: "For AI specifications: images add context but also token weight. Use them for visual clarification that text can't easily convey — UI layout, data flow diagrams, system architecture. Skip decorative images."
    },
    {
      id: 78,
      question: "What is the practical purpose of the 'Where to Write Markdown' section in Lesson 1?",
      options: { A: "To sell Markdown editing software", B: "To immediately enable hands-on practice — no setup needed. StackEdit.io in browser, VS Code with preview (Ctrl+Shift+V), or GitHub editor all let you write and preview Markdown instantly.", C: "To discourage beginners from starting", D: "To explain why Markdown tools are expensive" },
      correct: "B",
      explanation: "The tools section removes the 'I need to set up tools first' barrier. StackEdit.io works immediately in any browser with no installation. This enables immediate hands-on learning — critical for skill development.",
      studyNote: "For AI-native development, you'll write Markdown in: VS Code (for specs and CLAUDE.md), GitHub web editor (for README.md), any text editor (for AGENTS.md and SKILL.md files). All are equally valid."
    },
    {
      id: 79,
      question: "What does 'Markdown creates semantic meaning through structure' mean in the context of AI communication?",
      options: { A: "Markdown has special semantic HTML tags", B: "The STRUCTURE of Markdown (headings, lists, code blocks) communicates MEANING beyond just text — ## Features means 'this section describes capabilities', ordered list means 'required sequence', code block means 'literal output format'", C: "Semantic meaning is only for humans", D: "Structure and meaning are unrelated in Markdown" },
      correct: "B",
      explanation: "Expert insight from Lesson 2: 'structure isn't just about making text look nice — when you add Markdown headings and lists, you're creating semantic meaning that AI can parse.' Each Markdown element carries meaning: heading hierarchy = document organization, list type = sequence or parallelism, code blocks = literal format.",
      studyNote: "This is the deepest insight of Chapter 13: Markdown elements are a communication protocol between you and AI. Every element choice communicates architectural and organizational intent beyond the literal text content."
    },
    {
      id: 80,
      question: "Which Markdown element would you use to show a Python function example in a specification?",
      options: { A: "Bold text: **def my_function():**", B: "Fenced code block with python tag: triple backtick + python on first line, then the function code, then closing triple backtick", C: "Inline code: `def my_function():`", D: "An ordered list starting with '1. def'" },
      correct: "B",
      explanation: "Multi-line Python function → fenced code block with ```python language tag. Inline code (single backtick) is for short references within text (like calling `my_function()` in a sentence). Full function definitions need the fenced block.",
      studyNote: "Syntax rule: ```python enables Python syntax highlighting AND tells AI these are Python patterns to follow. The function in the code block becomes a concrete example for AI to use as a reference when implementing."
    },
    {
      id: 81,
      question: "What is the relationship between Markdown structure and the AI's 'attention mechanism'?",
      options: { A: "Markdown has no effect on AI attention", B: "Markdown headings and structure create 'attention cues' — ## Features tells the model 'focus here for features,' instead of treating the entire document as one undifferentiated stream of tokens", C: "AI attention is only about token count", D: "Attention mechanism is bypassed when reading Markdown" },
      correct: "B",
      explanation: "From the Pro-Tip in Lesson 1: LLMs have an attention mechanism. Markdown headings create semantic signals that focus attention on relevant sections. Without structure, the model treats your entire spec as one continuous stream of tokens — harder to parse accurately.",
      studyNote: "This is the technical justification for all of Chapter 13: Markdown structure directly improves the attention mechanism's ability to find and use relevant information in your specification."
    },
    {
      id: 82,
      question: "What determines when to use a PARAGRAPH vs a LIST in a specification?",
      options: { A: "Paragraphs for long content, lists for short content", B: "Use PARAGRAPHS for explanation, context, and narrative (WHY). Use LISTS for enumeration of distinct items (WHAT). Problem section = paragraph; Features section = list; Installation = ordered list.", C: "Always use lists — they're clearer", D: "Always use paragraphs — they're more professional" },
      correct: "B",
      explanation: "Distinction: Paragraphs convey narrative and context (why this exists, what problem it solves). Lists enumerate distinct, countable items (what features, what steps). Mixing them correctly makes specifications both human-readable and machine-parseable.",
      studyNote: "Common mistake: putting everything in lists (even contextual explanations). Or putting everything in prose (even enumerable features). Match format to content type for optimal AI comprehension."
    },
    {
      id: 83,
      question: "What does the lesson mean by 'Markdown adds labels to text so both humans AND AI understand it'?",
      options: { A: "Markdown creates literal visible labels on text", B: "Markdown syntax (# for headings, - for lists, ``` for code) acts as semantic labels that tell BOTH humans (visual hierarchy) and AI (parseable structure) what each section of text represents", C: "Labels are only for machines", D: "Labels are only for humans" },
      correct: "B",
      explanation: "Analogy from the lesson: messy documents are like files scattered in a drawer (humans can find things but robots can't). Markdown is like labeled folders — both humans scanning visually AND AI parsing programmatically can find what they need instantly.",
      studyNote: "This is the fundamental insight: Markdown isn't just visual formatting (bold looks nice) — it's a labeling system that creates structure both humans and AI can navigate and parse."
    },
    {
      id: 84,
      question: "Why does the lesson include AI Colearning Prompts and Practice Exercises throughout each lesson?",
      options: { A: "To fill space in the chapter", B: "Immediate application reinforces understanding — writing specs and having AI review them reveals gaps in your specification skills faster than reading alone. Learning by doing with AI feedback.", C: "The exercises are mandatory graded assignments", D: "To test if students read the chapter" },
      correct: "B",
      explanation: "AI Colearning is hands-on: write a spec → ask AI to review → if AI can't implement it correctly, your spec wasn't clear. This feedback loop is faster than theory alone. The Verification Framework ensures you're developing critical evaluation skills.",
      studyNote: "This chapter's approach is itself an example of AIDD: use AI as a thinking partner to validate your specifications. This is the meta-lesson — the chapter teaches BOTH Markdown AND how to collaborate with AI for learning."
    },
    {
      id: 85,
      question: "What is the final Complete Specification Checklist after all 5 lessons of Chapter 13?",
      options: { A: "Just headings and code blocks", B: "Clear structure (headings) + Organized requirements (lists) + Concrete examples (code blocks) + Supporting resources (links) + Visual context (images) — all five elements working together", C: "Only the five elements in no particular order", D: "Specifications only need headings and lists" },
      correct: "B",
      explanation: "Complete specification = 5 elements: (1) Headings create document hierarchy, (2) Lists organize features and steps with correct type (ordered/unordered), (3) Code blocks show exact expected output and commands, (4) Links connect to resources, (5) Images provide visual context. All five together.",
      studyNote: "This 5-element framework applies to all future specifications you write: CLAUDE.md files, project specs, AGENTS.md configuration, and SKILL.md files. Master these 5 elements and you have the full specification toolkit."
    },
    {
      id: 86,
      question: "What is the correct syntax for STRIKETHROUGH text (GFM extension) in Markdown?",
      options: { A: "~~text~~ (double tilde before and after)", B: "-text- (dashes before and after)", C: "~~text (single tilde at start)", D: "<s>text</s> (HTML tags required)" },
      correct: "A",
      explanation: "GFM strikethrough: ~~text~~ (double tilde). This is a GitHub Flavored Markdown extension (not in base CommonMark). Useful in specifications for marking deprecated features, removed requirements, or outdated steps.",
      studyNote: "Strikethrough is one of the three GFM extensions mentioned in Lesson 1: tables, task lists (- [ ]), and strikethrough (~~text~~). All three are supported by most modern tools including Claude Code and GitHub."
    },
    {
      id: 87,
      question: "In terms of AI specification quality, what is the most important principle from Chapter 13?",
      options: { A: "Use as many Markdown features as possible", B: "Structure removes ambiguity — every Markdown element you add (heading, list, code block) eliminates AI guessing and increases implementation accuracy. Clear structure = precise AI output.", C: "Long specifications are always better", D: "Use the simplest possible formatting" },
      correct: "B",
      explanation: "The master principle: structure removes ambiguity. The weather app example proves it: same requirements, structured = all 4 features implemented; unstructured = only 1. Every Markdown element serves the goal of eliminating ambiguity and reducing AI iterations.",
      studyNote: "Connecting to Chapter 12's SDD Core Equation: 'Clear Specification + AI = 1-2 iterations of refinement.' Chapter 13 teaches HOW to make specifications clear enough to achieve that 1-2 iteration target."
    },
    {
      id: 88,
      question: "What does it mean that code blocks serve as 'executable documentation'?",
      options: { A: "Code blocks can be run directly from the specification", B: "The expected output shown in a code block becomes the acceptance test — AI generates code, runs it, compares actual output to the specification's code block. The spec IS the test.", C: "Executable documentation is a different product from specifications", D: "Only Python code blocks are executable" },
      correct: "B",
      explanation: "Expert insight from Lesson 4: code blocks serve as executable documentation — when you show expected output in a fenced code block, that becomes the acceptance test. This is why specification quality matters: vague description = vague acceptance test = unpredictable output.",
      studyNote: "This is the connection to SDD's Phase 6 (Validate): the expected output in code blocks IS the validation criteria. Did the generated code produce exactly this output? If not, either the spec or the implementation needs revision."
    },
    {
      id: 89,
      question: "How should you handle a specification that needs to reference multiple external library documentations?",
      options: { A: "List the library names without links", B: "Create a ## Resources section at the end with descriptive links for each library: '- [Library Name](url) - Purpose description'. Use reference-style links at document bottom for documents with many links.", C: "Embed all documentation inline using code blocks", D: "External documentation should not be referenced in specifications" },
      correct: "B",
      explanation: "Resources section with descriptive links: '- [requests library](https://requests.readthedocs.io/) - for making API calls'. Optionally use reference-style links for documents with many links (define [requests]: url at bottom, use [requests library][requests] in text).",
      studyNote: "Link text serves as context anchors for AI: [OpenWeatherMap API](url) tells AI you're using that specific API. This lets AI reference the correct API patterns when generating integration code."
    },
    {
      id: 90,
      question: "What is the significance of the Verification Framework in the context of LLM probabilistic outputs?",
      options: { A: "The Verification Framework is just a teaching tool with no practical application", B: "Since LLMs are probabilistic (produce variable outputs, can hallucinate), you must verify AI responses about your Markdown — AI can confidently say your spec is 'clear' when it's actually ambiguous", C: "The Verification Framework only applies to code review", D: "Verification is only needed for security-sensitive specifications" },
      correct: "B",
      explanation: "Chapter 12 established: LLMs are probabilistic — they can confidently hallucinate. Chapter 13's Verification Framework applies this: AI can say your spec is 'clear' when it's actually ambiguous. Always test by having AI implement the spec, not just review it.",
      studyNote: "The connection: Chapter 12 (LLM constraints) → Chapter 13 (verify AI responses about your Markdown). Concepts compound across chapters. Always validate by implementation, not just review."
    },
    {
      id: 91,
      question: "What does the lesson say about when to use BLOCKQUOTES (> syntax) in specifications?",
      options: { A: "Blockquotes should be used for all important notes", B: "The chapter focuses on the core 5 elements (headings, lists, code blocks, links, images). Blockquotes can be used for callouts and expert notes, but are not part of the primary specification toolkit.", C: "Blockquotes replace code blocks", D: "Blockquotes are used for legal disclaimers only" },
      correct: "B",
      explanation: "The chapter teaches 5 core elements for specifications. Blockquotes (>) appear in the chapter for callouts (Pro-Tips, Expert Insights) but are not one of the 5 primary elements for specification writing. Focus on the 5 core elements first.",
      studyNote: "The 5 core elements: headings (structure), lists (organization), code blocks (examples), links (context), images (visual). These 5 give you everything needed for complete, implementable specifications."
    },
    {
      id: 92,
      question: "What is the practical difference between `.md` and `.markdown` file extensions in your projects?",
      options: { A: ".md is for simple files; .markdown is for complex files", B: "No practical difference — both are functionally equivalent and recognized by all editors, GitHub, Claude Code, and AI tools. Always use .md (shorter, standard convention).", C: ".markdown supports more Markdown features than .md", D: ".md is only for README files" },
      correct: "B",
      explanation: "Both .md and .markdown are identical in function. Convention: always use .md — it's the standard for README.md, CLAUDE.md, AGENTS.md, SKILL.md, and all specification files. Shorter and universally expected.",
      studyNote: "File naming conventions you'll use: README.md (project overview), CLAUDE.md (Claude context), AGENTS.md (agent behavior rules), SKILL.md (skill documentation), spec.md (project specifications)."
    },
    {
      id: 93,
      question: "Why does Chapter 13 say 'Learning markdown as a SPECIFICATION LANGUAGE' instead of 'learning Markdown for formatting'?",
      options: { A: "To make the chapter sound more advanced", B: "The PURPOSE changes everything: formatting → make text look nice. Specification language → communicate precise intent to AI for code generation. Same syntax, completely different goal and application.", C: "Specification and formatting are the same thing", D: "Markdown cannot be used for formatting" },
      correct: "B",
      explanation: "Intent changes application: Markdown-for-formatting → use bold to highlight interesting points. Markdown-as-specification-language → use bold for critical requirements AI must not miss; use ordered lists only for sequential steps; use code blocks to show exact expected output. Same syntax, different purpose.",
      studyNote: "This reframing is the meta-lesson of Chapter 13. Understanding Markdown as a communication protocol for AI (not just formatting) changes how you apply every syntax element."
    },
    {
      id: 94,
      question: "What would a COMPLETE acceptance test validation look like using only Markdown elements from Chapter 13?",
      options: { A: "A simple heading saying 'Tests'", B: "## Acceptance Criteria section with: success criteria as a checklist (- [ ] items), expected outputs as ```text code blocks showing exact output, performance specs using inline code (`<200ms`) for measurements, and constraints as a bullet list", C: "A separate testing document outside the specification", D: "Acceptance tests cannot be expressed in Markdown" },
      correct: "B",
      explanation: "Combining Chapter 13 elements: GFM task list checkboxes (- [ ] for trackable criteria), code blocks for expected output format, inline code for measurable thresholds, bullet lists for constraints. All five elements serve the acceptance test.",
      studyNote: "This is the advanced application of Chapter 13: all 5 Markdown elements working together to create a testable specification. This is what SDD's Phase 6 (Validate) uses to verify implementation."
    },
    {
      id: 95,
      question: "What is the KEY insight about AI processing images in text-based workflows vs visual workflows?",
      options: { A: "AI always sees images in both workflows", B: "In VISUAL workflows (Claude.ai chat): AI sees the image directly. In TEXT-BASED workflows (reading spec files): AI only sees ![alt text](url). This is why descriptive alt text matters — it's the fallback when AI can't see the image.", C: "AI never processes images in any workflow", D: "Alt text is only for accessibility, not AI" },
      correct: "B",
      explanation: "Expert insight from Lesson 5: Modern AI is multimodal (can see images visually). BUT in coding workflows, AI reads your spec files as text — it only sees the alt text syntax, not the actual image. Write alt text that works for both scenarios.",
      studyNote: "Practical implication: when Claude Code reads your spec.md file, it processes the text including alt text. When you view the spec in claude.ai chat with the file attached, Claude can see the images. Design alt text for the text-only case."
    },
    {
      id: 96,
      question: "What would be WRONG about this specification fragment: '# My App \n # Features \n # Installation'?",
      options: { A: "Nothing — this is correct Markdown", B: "Three Level 1 headings (# used 3 times) — WRONG. Correct: '# My App' (title, once) then '## Features' and '## Installation' (Level 2 for sections). Multiple H1 breaks document hierarchy.", C: "The headings need more text after them", D: "Features and Installation should be Level 3" },
      correct: "B",
      explanation: "This violates the 'use Level 1 exactly once' rule. # is the document root — there can only be one. Features and Installation are main sections → they should be Level 2 (## Features, ## Installation). Three H1s = three document roots = broken hierarchy.",
      studyNote: "Common beginner pattern: treating # like a bold title rather than a structural element. # = 'this is the whole document.' ## = 'this is a section of the document.' Different levels = different organizational roles."
    },
    {
      id: 97,
      question: "In a specification for a CLI tool, what's the best way to show BOTH the command AND the expected output?",
      options: { A: "Just describe the command in prose", B: "Ordered list step with inline code for the command, followed by a ```text fenced block showing the exact output: '1. Run: `python app.py`' then code block with expected output", C: "Use a single code block for everything", D: "Use a table with command and output columns" },
      correct: "B",
      explanation: "Best practice: combine elements. Ordered list step for sequence context ('Step 3'), inline code for exact command (`python app.py`), then ```text code block showing the exact terminal output. This covers: sequence, exact command, and expected result.",
      studyNote: "This combination is used in the Task Tracker App Expected Output section: 'When the user runs `python tracker.py`, they should see:' followed by a ```text block showing the exact menu. Prose context + inline command + code block output."
    },
    {
      id: 98,
      question: "What is the 'Specification by Example' approach and how does it apply to edge cases?",
      options: { A: "Only show the happy path in specifications", B: "Show BOTH normal case AND edge cases in code blocks — empty state ('No tasks yet'), error state, boundary conditions. AI uses these as acceptance tests for EVERY case you show, not just the happy path.", C: "Edge cases are handled separately in test files", D: "Show only the most complex case" },
      correct: "B",
      explanation: "From Lesson 4 Pro-Tip: 'including edge cases (like empty states) in your code blocks gives AI a hint to handle these scenarios.' Show the empty list state, error messages, and boundary conditions as code blocks. AI will implement handlers for each shown case.",
      studyNote: "The Task Tracker example shows three cases: normal task list, menu display, and empty state ('No tasks yet. Use option 1 to add a task.'). All three become acceptance tests for the generated code."
    },
    {
      id: 99,
      question: "What is the master connection between Chapter 13 (Markdown) and Chapter 12 (Agent Factory)?",
      options: { A: "They are separate topics with no connection", B: "Markdown IS the specification language that powers the entire Agent Factory: SDD specifications, AGENTS.md files, SKILL.md files, CLAUDE.md context — all use Markdown. Learning Chapter 13 is learning the language of Chapter 12 in practice.", C: "Chapter 13 replaces everything from Chapter 12", D: "Chapter 13 only adds syntax details with no conceptual connection" },
      correct: "B",
      explanation: "Full connection: Chapter 12 teaches the WHY (SDD, Agent Factory, Digital FTEs, incubator/specialist model). Chapter 13 teaches the HOW (Markdown is the language you use to specify, document, and configure everything). You can't do Chapter 12 without Chapter 13 skills.",
      studyNote: "Every key Chapter 12 artifact uses Markdown: AGENTS.md (counters statelessness), SKILL.md (packages expertise), CLAUDE.md (project constitution), SDD specifications (drive implementation). Chapter 13 is the practical toolkit for Chapter 12's vision."
    },
    {
      id: 100,
      question: "What is the ultimate goal of mastering Markdown as a specification language in the context of AIDD?",
      options: { A: "To create visually beautiful documents", B: "To write specifications so clear and concrete that AI needs only 1-2 iterations to generate correct implementations — making you an effective AI orchestrator who communicates intent precisely through structured specifications", C: "To replace coding entirely", D: "To learn a new programming language" },
      correct: "B",
      explanation: "The complete picture: Markdown as specification language → clear intent → AI understands exactly what to build → 1-2 iterations (not 5-10) → faster development → more capacity for judgment and validation → the orchestrator role from Chapter 12 becomes real.",
      studyNote: "SDD Core Equation: 'Clear Specification + AI = 1-2 iterations of refinement.' Chapter 13 teaches you how to WRITE 'Clear Specification.' Mastering Chapter 13 is mastering the front-end of the entire AIDD methodology."
    }
  ]
}
