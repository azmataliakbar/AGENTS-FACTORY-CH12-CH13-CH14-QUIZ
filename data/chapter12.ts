import { Chapter } from '../types/quiz'

export const chapter12: Chapter = {
  id: 'ch12',
  number: 12,
  title: 'The AI Agent Factory Paradigm',
  description: 'Master the foundational concepts of AI-native development and the Agent Factory paradigm',
  theme: {
    primary: 'blue-600',
    secondary: 'blue-400',
    gradient: 'from-blue-600 to-blue-900',
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    badge: 'bg-blue-100 text-blue-700',
    button: 'bg-blue-600 hover:bg-blue-700',
    correct: 'bg-green-100 border-green-500 text-green-800',
    wrong: 'bg-red-100 border-red-500 text-red-800',
    timer: 'bg-blue-600',
    timerWarn: 'bg-yellow-500',
    timerDanger: 'bg-red-600',
  },
  questions: [
    // LESSON 1: 2025 Inflection Point & Agent Maturity Model
    {
      id: 1,
      question: "At the 2025 ICPC World Finals in Baku, what unprecedented achievement did OpenAI accomplish?",
      options: {
        A: "Won by solving 10 of 12 problems",
        B: "Achieved a perfect score solving all 12 problems within the time limit",
        C: "Tied with the human champion team",
        D: "Solved only the hardest problem that humans couldn't"
      },
      correct: "B",
      explanation: "OpenAI achieved a perfect score, solving all 12 problems within the 5-hour limit, surpassing the human team from St. Petersburg which solved 11 of 12.",
      studyNote: "The ICPC World Finals result was historic because competitive programming requires complex reasoning and debugging — not just autocomplete. This was convergent validation of AI reaching production quality."
    },
    {
      id: 2,
      question: "What win rate did Claude Opus 4.1 achieve against human expert programmers on the GDPval Benchmark in September 2025?",
      options: {
        A: "15%",
        B: "40.6%",
        C: "49%",
        D: "78%"
      },
      correct: "C",
      explanation: "Claude Opus 4.1 achieved a 49% win rate against human experts. 18 months prior, best AI models scored below 15% on similar benchmarks — representing exponential improvement.",
      studyNote: "The GDPval benchmark measures AI against human expert programmers. The jump from <15% to 49% in 18 months represents exponential (not incremental) progress — a key signal of the inflection point."
    },
    {
      id: 3,
      question: "According to the Stack Overflow 2025 Developer Survey, what percentage of professional developers use or plan to use AI coding tools?",
      options: {
        A: "51%",
        B: "67%",
        C: "84%",
        D: "90%"
      },
      correct: "C",
      explanation: "84% of professional developers use or plan to use AI tools, with 51% reporting daily use. This represents mainstream professional adoption.",
      studyNote: "84% adoption signals the question has shifted from 'should I try AI tools?' to 'which AI tool fits my workflow?' — a classic indicator of mainstream adoption."
    },
    {
      id: 4,
      question: "What does the $3 trillion developer economy figure represent?",
      options: {
        A: "Annual AI investment by enterprises globally",
        B: "The market cap of all AI companies combined",
        C: "The annual economic output of approximately 30 million software developers worldwide",
        D: "The projected value of agentic AI by 2030"
      },
      correct: "C",
      explanation: "30 million developers × $100,000 average economic value = $3 trillion developer economy. Every AI productivity gain ripples across this entire market.",
      studyNote: "This figure contextualizes why AI disruption to software development is so significant — it's restructuring a $3 trillion economy in real-time."
    },
    {
      id: 5,
      question: "Why is software development described as uniquely self-disrupting compared to other industries?",
      options: {
        A: "Because software companies have more funding than other industries",
        B: "Because software disrupts itself — the tools that build software change how software gets built",
        C: "Because software developers adopt new technology faster than other workers",
        D: "Because AI was invented by software companies"
      },
      correct: "B",
      explanation: "Agriculture was disrupted by external force (tractors), manufacturing by robots. But software disrupts software — there's no 'adapt gradually' option when your tools, workflow, and mental models all shift simultaneously.",
      studyNote: "Self-disruption is faster and more complete than external disruption. This is why the AI transition in software development is accelerating faster than other industry disruptions."
    },
    {
      id: 6,
      question: "What are the two evolutionary stages in the Agent Maturity Model?",
      options: {
        A: "Beginner and Expert",
        B: "Development and Production",
        C: "Incubator (General Agents) and Specialist (Custom Agents)",
        D: "Autocomplete and Autonomous"
      },
      correct: "C",
      explanation: "The Agent Maturity Model has Stage 1: Incubation (General Agents explore requirements) and Stage 2: Specialization (Custom Agents execute with reliability). This is a progression, not a choice.",
      studyNote: "Key insight: General Agents and Custom Agents don't compete — General Agents BUILD Custom Agents. The incubator gives birth to the specialist."
    },
    {
      id: 7,
      question: "What is the developer's role when working with a General Agent (Incubator stage)?",
      options: {
        A: "Typist — writing code line by line",
        B: "Director — setting intent, providing access, reviewing, and course correcting",
        C: "Builder — engineering purpose-built systems",
        D: "Executor — implementing predefined workflows"
      },
      correct: "B",
      explanation: "In the Incubator stage, your role is Director: Set Intent, Provide Access, Review the Work, and Course Correct. The agent handles tactical execution while you provide strategic direction.",
      studyNote: "Director vs Builder is a key distinction. Director mode = exploration. Builder mode = production engineering. Knowing which mode you're in determines which tools you use."
    },
    {
      id: 8,
      question: "What is 'dynamic planning' in the context of General Agents?",
      options: {
        A: "Using multiple AI models simultaneously",
        B: "The agent plans from scratch without pre-defined templates, decomposing your goal into subtasks on the fly",
        C: "Updating deployment plans automatically",
        D: "Scheduling AI tasks based on server availability"
      },
      correct: "B",
      explanation: "Dynamic planning means you provide a goal (not a plan) and the agent decomposes it into subtasks autonomously. You didn't plan the project — the Incubator planned it for you.",
      studyNote: "This is what makes General Agents powerful for exploration — they don't need rigid step-by-step instructions. Just a goal."
    },
    {
      id: 9,
      question: "Which of the following is an Anti-Pattern in the Agent Maturity Model?",
      options: {
        A: "Using General Agents for exploration",
        B: "Building Custom Agents after requirements crystallize",
        C: "Premature Specialization — building a Custom Agent before requirements stabilize",
        D: "Starting with Incubation before moving to Specialization"
      },
      correct: "C",
      explanation: "Premature Specialization means building a Custom Agent before you know what it should do. You'll over-engineer a solution to the wrong problem. Three anti-patterns exist: Premature Specialization, Perpetual Incubation, and Skipping Incubation.",
      studyNote: "The three anti-patterns: (1) Premature Specialization — build too early. (2) Perpetual Incubation — never ship. (3) Skipping Incubation — miss requirements."
    },
    {
      id: 10,
      question: "In the Agent Factory paradigm, what is the relationship between the feedback loop and production deployment?",
      options: {
        A: "Production deployment ends the feedback loop",
        B: "Each production deployment generates data that feeds back into the incubator, spawning improvements and new specialists",
        C: "The feedback loop only applies during development",
        D: "Production deployments replace the need for General Agents"
      },
      correct: "B",
      explanation: "The Agent Factory never stops — each deployment generates feedback that improves existing agents and spawns new ones. The Incubator doesn't retire after creating a Specialist; it continues evolving.",
      studyNote: "The factory metaphor is key: General Agents are the factory floor, Custom Agents are the products, and the factory never stops producing."
    },

    // LESSON 2: Three Core LLM Constraints
    {
      id: 11,
      question: "What does it mean that LLMs are 'stateless'?",
      options: {
        A: "LLMs cannot process code",
        B: "Every API call starts fresh with no memory of previous interactions — the model has amnesia between sessions",
        C: "LLMs don't maintain server state",
        D: "LLMs cannot remember data within a single conversation"
      },
      correct: "B",
      explanation: "Stateless means each API call is a completely fresh start. The application (not the model) stores conversation history and re-sends it with every message. The model reads the whole conversation from scratch each time.",
      studyNote: "The 'illusion of memory' in ChatGPT/Claude is the application re-injecting history each turn, not the model remembering. This is why AGENTS.md exists — to provide persistent context."
    },
    {
      id: 12,
      question: "Why does the AGENTS.md file exist as a direct response to LLM constraints?",
      options: {
        A: "To make code more readable for humans",
        B: "To counter statelessness — it's a persistent file that gets injected into context giving every session consistent baseline knowledge",
        C: "To reduce token costs",
        D: "To prevent hallucinations"
      },
      correct: "B",
      explanation: "AGENTS.md is a direct response to statelessness. Because the model forgets everything between sessions, AGENTS.md provides persistent context about your project, tech stack, and coding style — injected fresh each session.",
      studyNote: "Each methodology in the book exists because of the three constraints. AGENTS.md → counters statelessness. SDD → counters probabilistic outputs. Context engineering → counters limited context."
    },
    {
      id: 13,
      question: "What does 'probabilistic' output mean for LLMs?",
      options: {
        A: "LLMs can predict the future",
        B: "Given the same input, an LLM will often produce different outputs because it samples from probability distributions",
        C: "LLMs calculate mathematical probabilities",
        D: "LLMs are unreliable and should not be used in production"
      },
      correct: "B",
      explanation: "LLMs generate text by sampling from probability distributions at each token step. The same prompt can yield different valid outputs. This isn't a bug — it's the designed behavior enabling creative problem-solving.",
      studyNote: "Probabilistic outputs are both a limitation (no guaranteed reproducibility) and a strength (creative problem-solving, multiple valid solutions). Work with it by using specs to constrain variation."
    },
    {
      id: 14,
      question: "What is the 'temperature' parameter in LLMs and what does temperature = 0 produce?",
      options: {
        A: "Controls server performance; temperature 0 = fastest response",
        B: "Controls randomness; temperature 0 = model always picks highest-probability token (most deterministic)",
        C: "Controls context window size; temperature 0 = minimum context",
        D: "Controls cost; temperature 0 = cheapest responses"
      },
      correct: "B",
      explanation: "Temperature controls how much randomness influences output. T=0 is most deterministic (always picks highest-probability token). T=0.7 is balanced creativity. T=1.0+ is high creativity with risk of incoherence.",
      studyNote: "Even at temperature=0, subtle variations can occur due to floating-point calculations. True determinism isn't guaranteed, which is why validation remains essential."
    },
    {
      id: 15,
      question: "As of early 2026, which frontier model has the largest context window?",
      options: {
        A: "GPT-5.2 at 256K tokens",
        B: "Claude Opus 4.5 at 200K tokens",
        C: "Gemini 3 Pro at 2M tokens",
        D: "All models have the same 128K context"
      },
      correct: "C",
      explanation: "Gemini 3 Pro has a 2M token context window (~5,000 pages). GPT-5.2 has 256K (~600 pages) and Claude Opus 4.5 has 200K (~500 pages). But larger windows still have tradeoffs: higher latency, cost, and 'lost in the middle' effects.",
      studyNote: "Even 2M tokens fills up quickly on enterprise codebases. Smart context selection (AI-First IDEs) is more important than raw window size."
    },
    {
      id: 16,
      question: "What is the 'lost in the middle' effect in LLM context windows?",
      options: {
        A: "When code in the middle of a file gets corrupted",
        B: "Information in the center of a very long context gets less attention than content at the beginning or end",
        C: "When the model forgets the user's question midway through a response",
        D: "When context windows are split across multiple servers"
      },
      correct: "B",
      explanation: "Research shows LLMs pay more attention to the beginning and end of long contexts. Information in the middle can be effectively 'lost.' This is why front-loading important constraints in specifications matters.",
      studyNote: "Practical implication: put your most critical requirements at the TOP of specifications. If context is truncated or attention fades, the most important things survive."
    },
    {
      id: 17,
      question: "What is the LLM 'hallucination' risk and why does it happen?",
      options: {
        A: "LLMs generate images that don't exist",
        B: "LLMs confidently generate code or facts that look correct but contain subtle bugs or reference non-existent APIs",
        C: "LLMs create infinite loops in code",
        D: "LLMs repeat the same output multiple times"
      },
      correct: "B",
      explanation: "Hallucination occurs because probabilistic generation produces confident-sounding outputs from statistical patterns — not verified facts. The model doesn't 'know' it's wrong. This is why validation isn't optional.",
      studyNote: "Hallucination is directly tied to the probabilistic constraint. You cannot trust AI-generated code without verification — this is why the SDD Validate phase exists."
    },
    {
      id: 18,
      question: "How do the three LLM constraints (stateless, probabilistic, limited context) interconnect?",
      options: {
        A: "They don't — each constraint operates independently",
        B: "They compound: stateless requires re-injecting context efficiently (context is limited), and probabilistic outputs vary without anchoring specs",
        C: "Solving one constraint automatically solves the others",
        D: "Only the context limit affects practical development"
      },
      correct: "B",
      explanation: "The constraints compound: Stateless means you must re-inject context every session, but context is limited so you must re-inject efficiently. Probabilistic outputs vary more when context is sparse. Vague specs + limited context = wildly varying outputs.",
      studyNote: "SDD addresses all three simultaneously: specifications persist across sessions (counters statelessness), clear specs constrain probabilistic outputs, concise specs maximize limited context."
    },
    {
      id: 19,
      question: "Why is 'context engineering' described as a core skill for AI-native development?",
      options: {
        A: "Because more context always produces better results",
        B: "Because deciding what goes INTO the context window directly impacts output quality — quality over quantity",
        C: "Because context engineering reduces API costs to zero",
        D: "Because context engineering replaces the need for specifications"
      },
      correct: "B",
      explanation: "Context is zero-sum: every token spent on irrelevant history is a token NOT available for code and specs. Deciding what to include (and what to exclude) directly determines output quality. Noise dilutes signal.",
      studyNote: "Conversation management strategy: when a session becomes unwieldy with old context, summarize progress and start fresh with only relevant context. This is better than dragging thousands of tokens of irrelevant history."
    },
    {
      id: 20,
      question: "What is the correct mental model for thinking about AI as a collaborator given its constraints?",
      options: {
        A: "AI is a knowledgeable colleague who remembers our work together",
        B: "AI is a brilliant expert with amnesia who I must brief from scratch each time, concisely",
        C: "AI is a search engine that needs better queries",
        D: "AI is a junior developer who learns over time"
      },
      correct: "B",
      explanation: "The correct model: 'a brilliant expert with amnesia' — you must provide all relevant context every session, concisely, then specify what you need, validate what you get, and expect iteration.",
      studyNote: "This mental model transforms how you work with AI. You stop fighting the constraints and start designing workflows that work WITH them — which is when AI becomes genuinely productive."
    },

    // LESSON 3: From Coder to Orchestrator & OODA Loop
    {
      id: 21,
      question: "According to Microsoft CEO Satya Nadella at Davos 2026, what new role has AI created by combining traditional developer roles?",
      options: {
        A: "AI Engineer",
        B: "Full-Stack Builder",
        C: "Prompt Architect",
        D: "Digital Orchestrator"
      },
      correct: "B",
      explanation: "Nadella described combining product managers, designers, frontend, and backend engineers into 'Full-Stack Builders' — because AI handles implementation details of every layer, a single developer can own what previously required four specialists.",
      studyNote: "Full-Stack Builder = the industry term for Orchestrator. AI collapses specialist silos by handling implementation details across all layers."
    },
    {
      id: 22,
      question: "What percentage of developer work time does the text identify as 'mechanical repetition, pattern application, and context transfer' — tasks AI excels at?",
      options: {
        A: "50%",
        B: "60%",
        C: "80%",
        D: "95%"
      },
      correct: "C",
      explanation: "80% of what developers historically typed was mechanical repetition (CRUD, for-loops), pattern application (known solutions), and context transfer (moving intent into syntax). AI excels at all three, leaving orchestration for humans.",
      studyNote: "The 80/20 split explains the productivity numbers: developers who let AI handle 80% of typing can focus entirely on the 20% that actually requires human judgment."
    },
    {
      id: 23,
      question: "What does the OODA Loop stand for, and who developed it?",
      options: {
        A: "Observe, Output, Design, Act — developed by John McCarthy",
        B: "Observe, Orient, Decide, Act — developed by military strategist John Boyd",
        C: "Optimize, Orient, Deploy, Automate — developed by Google DeepMind",
        D: "Observe, Organize, Develop, Automate — developed by OpenAI"
      },
      correct: "B",
      explanation: "OODA = Observe, Orient, Decide, Act. Developed by military strategist John Boyd, it's now fundamental to how autonomous agents operate. Agentic AI tools like Claude Code reason through OODA loops rather than just predicting once.",
      studyNote: "The OODA loop explains WHY Claude Code can debug iteratively: it observes the error, orients to root cause, decides on a fix, acts, then observes results again — cycling until solved."
    },
    {
      id: 24,
      question: "What is the key difference between Generation 3 (Feature Implementation) and Generation 4 (Agentic Mainstream) AI tools?",
      options: {
        A: "Gen 3 uses more parameters than Gen 4",
        B: "Gen 3 could read codebases but required human to trigger every step; Gen 4 agents handle multi-step tasks (hours of work) independently",
        C: "Gen 4 is cheaper than Gen 3",
        D: "Gen 3 could only write Python; Gen 4 supports all languages"
      },
      correct: "B",
      explanation: "Gen 3 (Cursor, early VS Code extensions) read codebases but humans triggered every step. Gen 4 (Claude Code Opus 4.5, Gemini CLI) orchestrate multi-step tasks independently — writing code, running tests, submitting PRs autonomously.",
      studyNote: "Gen 4 benchmark: Gemini 3 Flash hits ~76% on SWE-bench Verified, solving 3 of 4 real-world GitHub issues unassisted. This is the Agentic Mainstream era you're learning in."
    },
    {
      id: 25,
      question: "In AI-Orchestrated development, how does the coding phase time compare to Traditional development?",
      options: {
        A: "Same time (80 hours)",
        B: "Slightly faster (60 hours)",
        C: "Dramatically faster (8 hours vs 80 hours) because you're validating AI implementation rather than typing it",
        D: "Slower because AI needs more specification time"
      },
      correct: "C",
      explanation: "Traditional: 80 hours coding. AI-Orchestrated: 8 hours validating AI code. Total release time drops from 140 hours to 33 hours (4x faster) because the developer focuses on judgment and validation, not typing.",
      studyNote: "The compounding effect: 10 features × 40 hours traditional vs 10 hours AI-orchestrated = 400 vs 100 hours. PLUS better documentation and tested code."
    },
    {
      id: 26,
      question: "What is the human 'Judgment Layer' in orchestration?",
      options: {
        A: "A special AI model that checks other AI models",
        B: "The human-provided layer that answers: what does success look like, which tradeoffs matter, what constraints exist, and is AI's work correct",
        C: "A management dashboard for AI agents",
        D: "A code review tool"
      },
      correct: "B",
      explanation: "The Judgment Layer is what humans provide that AI cannot: defining success criteria, making constraint tradeoffs, writing specifications, and validating output quality. Judgment is NOT typing — it's understanding deeply enough to direct.",
      studyNote: "Three capabilities the Judgment Layer requires: (1) Problem clarity — can you explain what you're building? (2) Constraint awareness — what limits exist? (3) Quality standards — how will you know if AI's work is good?"
    },
    {
      id: 27,
      question: "Generation 5 (2026-Beyond) AI is called 'Resident AI.' What distinguishes it from Generation 4?",
      options: {
        A: "It uses more GPU compute",
        B: "It monitors production telemetry, self-heals issues, and responds to 'Business Intent' declarations rather than waiting for prompts",
        C: "It generates better code quality",
        D: "It supports more programming languages"
      },
      correct: "B",
      explanation: "Gen 5 Resident AI doesn't wait for prompts — it monitors production, detects issues, fixes them before users notice, and responds to business intent (e.g., 'scale to 50k concurrent users') by optimizing infrastructure autonomously.",
      studyNote: "Human role evolution: Gen 1=Typist, Gen 2=Prompt Engineer, Gen 3=Architect, Gen 4=Orchestrator, Gen 5=Policy Governor. Each generation shifts more implementation to AI."
    },
    {
      id: 28,
      question: "How does the orchestrator's role change across the 5 SDLC phases (Planning, Coding, Testing, Deployment, Operations)?",
      options: {
        A: "The orchestrator takes on more work in each phase",
        B: "Human work consistently shifts from execution to judgment — validating AI-generated output in each phase",
        C: "The orchestrator only matters in the coding phase",
        D: "AI replaces humans entirely in all five phases"
      },
      correct: "B",
      explanation: "In every SDLC phase, humans shift from execution (typing requirements, writing code, creating tests, running scripts, monitoring dashboards) to judgment (validating AI specifications, code, test strategy, deployment, incident diagnosis).",
      studyNote: "The consistent pattern across all 5 phases: Human sets the bar → directs AI work → validates result. This is the orchestrator's job description at every stage."
    },
    {
      id: 29,
      question: "What is the new 'Orchestrator' skill stack prioritization compared to the old 'Typist' stack?",
      options: {
        A: "Same skills, just faster execution",
        B: "Old: syntax, frameworks, algorithms, debugging. New: problem decomposition, quality validation, constraint analysis, prompting/direction",
        C: "Old: programming. New: business strategy only",
        D: "Old: single language. New: multiple languages"
      },
      correct: "B",
      explanation: "Old Typist skills: programming syntax, framework knowledge, algorithm implementation, debugging. New Orchestrator skills: problem decomposition & specification, quality validation & judgment, constraint analysis & tradeoffs, prompting & direction.",
      studyNote: "You still need programming knowledge — you can't validate what you don't understand. But you're no longer spending 80% of time typing implementations."
    },
    {
      id: 30,
      question: "What is the key difference between passive AI tools (like ChatGPT without file access) and agentic AI tools (like Claude Code)?",
      options: {
        A: "Agentic tools are faster",
        B: "Passive tools predict (one response); agentic tools reason through OODA loops until the goal is achieved",
        C: "Agentic tools cost more",
        D: "Passive tools can't write code"
      },
      correct: "B",
      explanation: "Passive AI tools predict — they generate one response based on training data. Agentic tools reason — they cycle through OODA loops (Observe→Orient→Decide→Act→Observe), iterating until they achieve the goal.",
      studyNote: "This distinction explains why Claude Code can handle complex multi-step tasks while a simple chat interface cannot — it's not just smarter, it's architecturally different."
    },

    // LESSON 4: Five Powers and Modern AI Stack
    {
      id: 31,
      question: "What are the Five Powers of AI Agents?",
      options: {
        A: "Speed, Accuracy, Scale, Memory, Efficiency",
        B: "See, Hear, Reason, Act, Remember",
        C: "Plan, Code, Test, Deploy, Monitor",
        D: "Input, Process, Output, Store, Retrieve"
      },
      correct: "B",
      explanation: "The Five Powers: See (visual understanding), Hear (audio processing), Reason (complex decision-making), Act (execute and orchestrate across systems), Remember (maintain context and learn). Combined, they enable autonomous orchestration.",
      studyNote: "Each power alone is limited. Combined, they create something transformational. The hotel booking example demonstrates all 5 working together: Hear intent → Reason about requirements → Remember preferences → Act to book → See hotel details."
    },
    {
      id: 32,
      question: "What does the 'Act' power in AI agents specifically enable?",
      options: {
        A: "Generating text responses",
        B: "Calling APIs and using tools autonomously, performing actions across multiple systems, retrying and adapting when things fail",
        C: "Displaying visual interfaces",
        D: "Processing audio input"
      },
      correct: "B",
      explanation: "Act = Execute and Orchestrate: calling APIs autonomously, performing actions across multiple systems, coordinating complex workflows, retrying and adapting when things fail. Claude Code writing files, running tests, committing to Git is 'Act' in action.",
      studyNote: "Without 'Act,' an agent can plan brilliantly but can't do anything. Act is what transforms AI from advisor to executor."
    },
    {
      id: 33,
      question: "In the Modern AI Stack, what is Layer 2 (AI-First IDEs) responsible for?",
      options: {
        A: "Running the actual AI model computations",
        B: "Serving as the Skill Host — the environment where models, tools, and local file systems meet",
        C: "Deploying applications to production",
        D: "Managing user authentication"
      },
      correct: "B",
      explanation: "AI-First IDEs (Cursor, Windsurf, VS Code) act as the Skill Host — they are where frontier models, tools, and your local file system come together. They intelligently select relevant code context to maximize the limited context window.",
      studyNote: "The three layers: Layer 1 = Frontier Models (reasoning engines), Layer 2 = AI-First IDEs (context orchestrators/skill hosts), Layer 3 = Agent Skills (autonomous workers)."
    },
    {
      id: 34,
      question: "What problem does the User Intent paradigm solve compared to traditional User Interface design?",
      options: {
        A: "It makes interfaces load faster",
        B: "Instead of users navigating 14 manual steps, users state intent conversationally and AI orchestrates all actions autonomously",
        C: "It eliminates the need for servers",
        D: "It makes interfaces more colorful"
      },
      correct: "B",
      explanation: "Traditional UX: User → Interface → Action (14 manual hotel booking steps). Agentic UX: User Intent → Agent → Orchestrated Actions (3 conversational exchanges). The interface disappears — users state WHAT they want, agents figure out HOW.",
      studyNote: "The design challenge shifted from 'how do we make 14 steps feel smooth?' to 'how do we author the skill that handles all 14 steps autonomously?'"
    },
    {
      id: 35,
      question: "What is 'Progressive Disclosure' in the context of Agent Skills?",
      options: {
        A: "Gradually showing users more advanced features",
        B: "Loading only skill metadata (~100 tokens) at startup, then loading full skill content only when needed — achieving 80-98% token reduction",
        C: "Revealing AI capabilities over time",
        D: "Progressive UI animations"
      },
      correct: "B",
      explanation: "Progressive Disclosure: Level 1 startup loads only name+description (~100 tokens). Level 2 activates full SKILL.md when task requires it. Level 3 loads supporting resources only when actually needed. Result: 80-98% token reduction.",
      studyNote: "Without progressive disclosure, loading 50 skills at startup at full instructions would exhaust your context window before doing any actual work."
    },
    {
      id: 36,
      question: "What is the '2026 Breakthrough' in MCP (Model Context Protocol)?",
      options: {
        A: "Support for streaming responses",
        B: "Bidirectional Sampling — MCP servers can now 'ask' the LLM a question, not just receive commands",
        C: "Integration with mobile devices",
        D: "Support for voice interfaces"
      },
      correct: "B",
      explanation: "MCP 2026 introduced Bidirectional Sampling: MCP servers can now ask the LLM questions (e.g., a database server can ask 'should I optimize this index?'). Previously communication was one-way (model → tool only).",
      studyNote: "This shift from one-way to bidirectional communication transforms MCP from a 'tool connector' to a true collaborative protocol between AI and systems."
    },
    {
      id: 37,
      question: "What are the three phases of AI evolution that led to the agentic era?",
      options: {
        A: "Narrow AI → General AI → Super AI",
        B: "Predictive AI → Generative AI → Agentic AI",
        C: "Rule-based → Machine Learning → Deep Learning",
        D: "Chatbot → Assistant → Agent"
      },
      correct: "B",
      explanation: "Phase 1: Predictive AI (forecasting from data, e.g., Netflix recommendations). Phase 2: Generative AI (creating content when prompted). Phase 3: Agentic AI (autonomous action to achieve goals — AI shifts from tool to teammate).",
      studyNote: "The key difference at each phase: Predictive=forecasts, Generative=creates when asked, Agentic=initiates and completes workflows autonomously without constant prompting."
    },
    {
      id: 38,
      question: "What is 'Skill Portability' in the Agent Skills standard?",
      options: {
        A: "Moving skills between servers",
        B: "A SQL Expert skill written for Claude Code works instantly in Gemini CLI or OpenAI Codex",
        C: "Exporting skills as PDF documents",
        D: "Running skills on mobile devices"
      },
      correct: "B",
      explanation: "Skill Portability means a skill written once works across all compliant agents. A 'SQL Expert' skill for Claude Code works immediately in Gemini CLI or Codex. This is the 'write once, use everywhere' principle for AI expertise.",
      studyNote: "Skills are stored as SKILL.md files in folders — simple Markdown. This makes them portable, version-controllable, and shareable across the entire agent ecosystem."
    },
    {
      id: 39,
      question: "In the 2024 vs 2026 AI Stack comparison, what replaced 'Tool Silos (Monolithic)' with 'Modular Stack (Composable)'?",
      options: {
        A: "Better hardware",
        B: "Industry convergence on open standards: MCP and agentskills.io",
        C: "New programming languages",
        D: "Faster internet speeds"
      },
      correct: "B",
      explanation: "2024 had vendor lock-in (GPT Actions didn't work in Claude). 2026 has open standards — MCP and agentskills.io enable cross-platform agent deployment. Skills live in your repo as .md files, independent of any model provider.",
      studyNote: "You own your skills in 2026. They're .md files in your repo. Switch from Claude to GPT? Your skills come with you. This is the composable era."
    },
    {
      id: 40,
      question: "What is the 'Remember' power and why is it architecturally different from the stateless LLM constraint?",
      options: {
        A: "They're the same thing — Remember IS stateful memory",
        B: "Remember is implemented at the agent/application layer (storing preferences, history) while LLMs themselves remain stateless — the agent manages memory, not the model",
        C: "Remember requires special hardware",
        D: "Remember only works with certain AI models"
      },
      correct: "B",
      explanation: "LLMs are inherently stateless — they don't remember. The 'Remember' power is implemented at the agent/application layer: storing user preferences, conversation history, domain knowledge in databases that get injected into future sessions.",
      studyNote: "This is the architectural resolution to the stateless constraint: the agent orchestration layer handles memory, the LLM handles reasoning. They work together."
    },

    // LESSON 5: AIFF Standards
    {
      id: 41,
      question: "What does AAIF stand for and when was it announced?",
      options: {
        A: "Advanced AI Features Foundation — announced January 2026",
        B: "Agentic AI Foundation — announced December 9, 2025 under the Linux Foundation",
        C: "Artificial Agent Intelligence Framework — announced March 2025",
        D: "Automated AI Integration Framework — announced by Google in 2024"
      },
      correct: "B",
      explanation: "AAIF = Agentic AI Foundation, announced December 9, 2025. It's a Linux Foundation initiative providing neutral governance for open AI agent standards. OpenAI, Anthropic, and Block donated their core technologies to neutral governance.",
      studyNote: "AAIF's significance: competitors (OpenAI, Anthropic, Google, Microsoft) agreed that infrastructure everyone needs should belong to everyone. Compete on products, not foundations."
    },
    {
      id: 42,
      question: "What is the 'M×N problem' that MCP solves?",
      options: {
        A: "Memory times network bandwidth issues",
        B: "M AI models × N tools = M×N custom integrations needed without a standard protocol; MCP reduces this to M+N",
        C: "Matrix multiplication in neural networks",
        D: "Mobile times native app development"
      },
      correct: "B",
      explanation: "Without MCP: 3 AI platforms × 10 CRMs = 30 custom integrations. With MCP: write one MCP server per tool, any MCP agent can use it. The M×N problem becomes M+N. MCP is 'USB for AI' — one standard connector.",
      studyNote: "MCP's three primitives: Resources (read-only data — eyes), Tools (actions that change state — hands), Prompts (reusable templates — playbooks)."
    },
    {
      id: 43,
      question: "What is the difference between README.md and AGENTS.md?",
      options: {
        A: "README.md is for Python projects; AGENTS.md is for JavaScript",
        B: "README.md tells humans what a project does; AGENTS.md tells AI agents how to BEHAVE in the project",
        C: "README.md is public; AGENTS.md is private",
        D: "They serve the same purpose"
      },
      correct: "B",
      explanation: "README.md answers 'What is this project?' for humans (goals, installation, contribution). AGENTS.md answers 'How should I behave in this project?' for agents (build commands, code style, security rules, architecture patterns).",
      studyNote: "AGENTS.md contains: build/test commands, code style rules, security constraints, architecture patterns. NOT project goals or human-oriented documentation."
    },
    {
      id: 44,
      question: "The 'goose' agent was originally built by Block and is now open source under which license?",
      options: {
        A: "MIT License",
        B: "GPL License",
        C: "Apache 2.0 License",
        D: "BSD License"
      },
      correct: "C",
      explanation: "goose is Apache 2.0 licensed — you can study its source code, which is valuable for understanding how to build Custom Agents. 75% of Block engineers use it, saving 8-10+ hours per week. It's a reference architecture for production agents.",
      studyNote: "Use Claude Code for productivity today; study goose for building Custom Agents tomorrow. goose provides battle-tested patterns from enterprise scale that tutorials and specs alone can't give you."
    },
    {
      id: 45,
      question: "What is the HIERARCHY RULE in AGENTS.md files for monorepos?",
      options: {
        A: "All AGENTS.md files are equally weighted",
        B: "Root AGENTS.md always takes precedence over subdirectory files",
        C: "The NEAREST AGENTS.md file takes precedence — enabling monorepo support where subprojects have different conventions",
        D: "AGENTS.md files must be identical across all subdirectories"
      },
      correct: "C",
      explanation: "The nearest AGENTS.md takes precedence. Company root has company-wide rules; frontend/ folder has React-specific rules; backend/ has Express-specific rules. The most local context wins.",
      studyNote: "This hierarchy enables large monorepos where different packages have different tooling, conventions, and rules — without one global AGENTS.md trying to cover everything."
    },
    {
      id: 46,
      question: "What problem does the MCP Apps Extension (SEP-1865) announced November 21, 2025 solve?",
      options: {
        A: "Slow MCP response times",
        B: "The limitation that AI agents could only communicate through chat text — MCP Apps enables interactive UIs (buttons, forms, charts) delivered directly from MCP servers",
        C: "MCP security vulnerabilities",
        D: "Cost of MCP server hosting"
      },
      correct: "B",
      explanation: "MCP Apps Extension allows MCP servers to deliver interactive UI components (buttons, forms, charts, dashboards) directly to host applications via ui:// URI scheme — moving beyond text-only chat interaction.",
      studyNote: "Evolution: Text Only → Structured Output (Markdown) → Interactive Components (Buttons, Forms, Visualizations). MCP Apps is what enables rich Digital FTE interfaces."
    },
    {
      id: 47,
      question: "As of December 2025, how many open-source projects had adopted the AGENTS.md standard?",
      options: {
        A: "1,000+",
        B: "10,000+",
        C: "60,000+",
        D: "100,000+"
      },
      correct: "C",
      explanation: "Since OpenAI introduced AGENTS.md in August 2025, it was adopted by 60,000+ open-source projects and every major AI coding agent. OpenAI's own repository contains 88 AGENTS.md files.",
      studyNote: "Rapid adoption across competing tools (Claude Code, Cursor, GitHub Copilot, Gemini CLI, Devin, goose) demonstrates the network effect of open standards — once critical mass hits, adoption accelerates."
    },
    {
      id: 48,
      question: "What is the complementary relationship between MCP and Agent Skills?",
      options: {
        A: "They are competing standards — use one or the other",
        B: "MCP = connectivity (how agents talk to tools/hands); Skills = expertise (what agents know how to do/training). Together: access + expertise",
        C: "MCP handles security; Skills handle functionality",
        D: "MCP is for enterprise; Skills are for personal use"
      },
      correct: "B",
      explanation: "MCP gives agents HANDS (connects to Stripe API). Skills give agents TRAINING (knows payment best practices, retry logic, error recovery). Without MCP: can't reach Stripe. Without Skills: reaches Stripe but handles payments poorly. Together: professional-level execution.",
      studyNote: "Always ask both: 'What MCP connections does this agent need?' AND 'What skills should it load?' They solve different parts of the same problem."
    },
    {
      id: 49,
      question: "What is the 'USB Lesson' used to explain AAIF standards?",
      options: {
        A: "AI should be as fast as USB data transfer",
        B: "Before USB (before AAIF): proprietary connectors caused fragmentation. After USB (after AAIF): any device works with any port — standards create larger markets benefiting everyone",
        C: "AI agents should be physically connected by USB",
        D: "AAIF standards use the USB protocol"
      },
      correct: "B",
      explanation: "Before USB: every device had proprietary connectors (fragmentation). After USB: any device with any port. AAIF is the USB Implementers Forum for AI — without it, your Digital FTE built for Claude won't work with GPT. With it: write once, sell everywhere.",
      studyNote: "The economic logic of standards: they create larger markets that benefit everyone more than fragmented proprietary ecosystems. This is why competitors collaborate on foundations."
    },
    {
      id: 50,
      question: "When did OpenAI officially adopt MCP across its products?",
      options: {
        A: "November 2024 when Anthropic released it",
        B: "March 2025",
        C: "December 2025",
        D: "January 2026"
      },
      correct: "B",
      explanation: "MCP adoption timeline: November 2024 (Anthropic open-sources MCP) → Early 2025 (Block, Apollo, Replit adopt) → March 2025 (OpenAI officially adopts) → April 2025 (Google DeepMind confirms) → December 2025 (donated to AAIF).",
      studyNote: "The speed of MCP adoption from Anthropic-only (Nov 2024) to industry standard (Mar 2025 OpenAI, Apr 2025 Google) — ~5 months — is unprecedented for a new protocol."
    },

    // LESSON 6: Digital FTE Business Strategy
    {
      id: 51,
      question: "What does FTE stand for and how does a 'Digital FTE' differ from traditional software tools?",
      options: {
        A: "Feature Test Engine; Digital FTEs run automated tests",
        B: "Full-Time Equivalent; Digital FTEs complete entire workflows autonomously unlike tools that require human operators",
        C: "Frontend Technology Engine; Digital FTEs handle UI",
        D: "Full Task Executor; Digital FTEs schedule tasks"
      },
      correct: "B",
      explanation: "FTE = Full-Time Equivalent (1.0 FTE = 40 hrs/week of work). A Digital FTE is an autonomous AI agent delivering the COMPLETE output of a human employee — focusing on outcomes rather than tasks, eliminating the need for a human operator.",
      studyNote: "Sarah's story: used AI as a productivity tool and got displaced. Marcus's story: owned a Digital FTE that encoded his expertise and licensed it. The difference is positioning: productivity tool vs. product."
    },
    {
      id: 52,
      question: "What is the '10% Moat' concept in the Generalist-to-Specialist Transition?",
      options: {
        A: "Keeping 10% of work manual to ensure job security",
        B: "The 10% of insights from deep domain experience that generic AI misses — the nuance, edge cases, political context that only comes from years of expertise",
        C: "A 10% discount for specialist services",
        D: "Targeting 10% of the market"
      },
      correct: "B",
      explanation: "Generic AI handles 90% (standard structure, grammar, basic facts). The 10% Moat is what only you know: specific regulations rarely enforced in a particular county, social dynamics that will kill a deal, or why a technically correct code pattern will fail at scale.",
      studyNote: "Why 'Prompt Engineering is NOT a Moat': Learning to prompt is easy and models improve making it obsolete. The real moat = knowing what the answer SHOULD look like, not just how to ask for it."
    },
    {
      id: 53,
      question: "In the Snakes and Ladders framework, which layer should solo entrepreneurs AVOID competing in?",
      options: {
        A: "Layer 2: General Agents as Developer Tools",
        B: "Layer 3: Custom Agents for Vertical Markets",
        C: "Layer 1: Consumer AI Backbone (where OpenAI and Google fight)",
        D: "Layer 4: Orchestrator Layer"
      },
      correct: "C",
      explanation: "Layer 1 (Consumer AI Backbone) = the Snakes. OpenAI and Google fight a brutal, expensive war for consumer mindshare spending billions. This is a two-player game. Solo entrepreneurs who compete here will lose. Find the Ladders instead.",
      studyNote: "Microsoft's Windows Mobile failure illustrates the lesson: tried to compete at Layer 1 against Apple/Google and collapsed to 5% market share. Should have owned enterprise first."
    },
    {
      id: 54,
      question: "What is the Digital FTE cost efficiency compared to human customer support agents?",
      options: {
        A: "2x more efficient",
        B: "10x more efficient",
        C: "50x more cost-efficient ($3 per ticket vs $150 per ticket)",
        D: "Same cost but available 24/7"
      },
      correct: "C",
      explanation: "Human agent: $6,000/month, 20 tickets/day = $150/ticket. Digital FTE: $1,500/month, 500+ tickets/day = $3/ticket. That's 50x more cost-efficient — and works 168 hours/week vs 40 hours/week.",
      studyNote: "The 50x efficiency makes Digital FTEs the strongest ROI argument in enterprise sales. Present the math (current cost vs Digital FTE cost) and let the numbers close the deal."
    },
    {
      id: 55,
      question: "What are the four monetization models for Digital FTEs?",
      options: {
        A: "Free, Basic, Pro, Enterprise",
        B: "Subscription, Success Fee, License, Marketplace",
        C: "Per-user, Per-query, Per-hour, Per-outcome",
        D: "Direct sale, Reseller, Franchise, Partnership"
      },
      correct: "B",
      explanation: "Four models: (1) Subscription ($500-2K/month recurring), (2) Success Fee (% of measured outcomes, aligned incentives), (3) License ($5K-50K annual self-hosted for enterprises), (4) Marketplace (volume play via platforms like GPT Store).",
      studyNote: "Hybrid Strategy tip: Start with Success Fee (prove value, zero client risk) → Upgrade to Subscription (recurring revenue) → For enterprise clients, offer License (compliance/data sovereignty needs)."
    },
    {
      id: 56,
      question: "What is the Piggyback Protocol Pivot (PPP) strategy's Phase 1?",
      options: {
        A: "Launch independent platform immediately",
        B: "Infrastructure Layering — build MCP server for data access and Agent Skills registry for standardized capabilities, creating vendor-agnostic integration",
        C: "Acquire a competitor",
        D: "Hire domain experts"
      },
      correct: "B",
      explanation: "Phase 1 (Months 0-6): Build two-part bridge: (1) MCP data layer — standardized JSON-RPC interface abstracting data access across incumbents, (2) Skills functional layer — standardized atomic capabilities. This creates low-risk market entry.",
      studyNote: "PPP reduces CAC by 60-80% and accelerates domain expertise by 3-5x vs greenfield. The key: piggybacking on incumbent marketplaces (Salesforce AppExchange, Shopify) for initial distribution."
    },
    {
      id: 57,
      question: "What is 'Shadow Mode' deployment and why is it important for high-risk Digital FTE domains?",
      options: {
        A: "Running agents secretly without user knowledge",
        B: "Agent runs in parallel with humans, making recommendations that are logged but NOT executed, measuring alignment before granting autonomy",
        C: "Dark theme for agent interfaces",
        D: "Backup deployment in case primary fails"
      },
      correct: "B",
      explanation: "Shadow Mode: Phase 1 (Weeks 1-4) — agent runs and recommends, humans decide. Phase 2 (Weeks 5-8) — humans use agent input but still decide. Phase 3 (Weeks 9+) — selective automation for high-confidence, low-risk scenarios only.",
      studyNote: "Shadow mode is the safest deployment strategy. It builds trust through demonstrated accuracy before granting autonomy. Measure: does agent agree with humans 80%+ of the time in shadow mode?"
    },
    {
      id: 58,
      question: "Which of the following is a 'Red Flag Signal' that should stop a Digital FTE project?",
      options: {
        A: "The client wants the project completed in 6 months",
        B: "High-Consequence Errors — where a single agent error causes severe harm and deployment validation cost exceeds automation benefit",
        C: "The project involves a large number of users",
        D: "The client requests outcome-based pricing"
      },
      correct: "B",
      explanation: "Six red flag signals: (1) Insufficient audit trail feasibility, (2) Irreplaceable human judgment, (3) Regulatory uncertainty, (4) High-consequence errors (patient death, financial ruin), (5) Adversarial pressure to skip validation, (6) Untrained/biased data.",
      studyNote: "Decision framework: 1 signal = yellow flag. 2+ signals = red flag, reconsider. 3+ signals = stop, redesign or abandon. Never let time pressure ('we need this live NOW') bypass safety validation."
    },
    {
      id: 59,
      question: "What are the three requirements for vertical market success with Custom Agents?",
      options: {
        A: "Speed, Scale, Security",
        B: "Domain Expertise (fine-tuned or vertical intelligence) + Deep Integrations with existing systems + Complete Agentic Solutions (end-to-end)",
        C: "Marketing, Sales, Support",
        D: "Frontend, Backend, DevOps"
      },
      correct: "B",
      explanation: "All three must work together: (1) Domain Expertise — either fine-tuned models OR vertical reusable intelligence. (2) Deep Integrations — must write back to incumbent systems. (3) Complete Agentic Solutions — end-to-end, not a slice. Missing ANY one = failure.",
      studyNote: "Why all three: Domain + Integrations but no agentic = data pipeline. Domain + Agentic but no integrations = sandbox demo. Integrations + Agentic but no domain = generic AI wrapper (replicated in weeks)."
    },
    {
      id: 60,
      question: "What is the 'Efficiency Multiplier: 90-10 Principle' for Digital FTEs?",
      options: {
        A: "Spend 90% on development and 10% on sales",
        B: "90% mechanical work goes to Digital FTE (50x cheaper), 10% judgment work goes to humans — resulting in same expertise output at 20% cost and 5x capacity",
        C: "Digital FTEs are 90% accurate 10% of the time",
        D: "Target clients with 90 employees and 10 locations"
      },
      correct: "B",
      explanation: "90% of tasks are mechanical (follow scripts, format data, handle requests) → Digital FTE does this 50x cheaper 24/7. 10% is judgment (escalate, handle exceptions, understand context) → Humans do this better. Result: same output quality, 20% cost, 5x capacity.",
      studyNote: "This explains why Instagram had 13 people building a $1B company and WhatsApp had 55 building a $19B company — their judgment was leveraged across thousands of automated processes."
    },

    // LESSON 7: Nine Pillars of AIDD
    {
      id: 61,
      question: "What is AIDD and what is its core transformation?",
      options: {
        A: "AI Development Dashboard — a monitoring tool for AI agents",
        B: "AI-Driven Development — a specification-first methodology that transforms developers into specification engineers and system architects",
        C: "Automated Integration Driven Design — a DevOps methodology",
        D: "Artificial Intelligence Domain Development — a training program"
      },
      correct: "B",
      explanation: "AIDD = AI-Driven Development: a specification-first methodology. Instead of writing code line by line, developers write specifications. AI agents generate, test, and refine implementation while developers focus on design, architecture, and validation.",
      studyNote: "AIDD has 9 characteristics: Specification-Driven, AI-Augmented, Agent-Orchestrated, Quality-Gated, Version-Controlled, Human-Verified, Iteratively-Refined, Documentation-Embedded, Production-Ready."
    },
    {
      id: 62,
      question: "What barrier does Pillar 1 (AI CLI & Coding Agents) remove?",
      options: {
        A: "The need for cloud infrastructure",
        B: "Working alone at your keyboard — debugging in isolation, reading docs solo, making architectural decisions without expertise",
        C: "The complexity of CSS styling",
        D: "The requirement for version control"
      },
      correct: "B",
      explanation: "Pillar 1 removes the 'working alone' barrier. AI CLI agents (Claude Code, Gemini Code Assist) provide a tireless partner that reads your entire codebase, suggests implementations, writes tests, and explains complex code — 24/7.",
      studyNote: "Key tools: Claude Code (Anthropic), Gemini Code Assist, GitHub Copilot CLI. These run in your terminal, access your codebase directly, and execute commands on your behalf."
    },
    {
      id: 63,
      question: "What is the 'M-Shaped Developer' and why was it nearly impossible before AI?",
      options: {
        A: "A developer who writes code using the letter M as a variable",
        B: "A developer with deep expertise in 2-4 complementary domains (vs T-shaped with one deep expertise) — impossible before AI because mastering multiple domains was cognitively overwhelming",
        C: "A developer who manages multiple teams",
        D: "A developer who specializes in mobile development"
      },
      correct: "B",
      explanation: "M-Shaped developers have deep expertise in 2-4 complementary domains. Before AI: impossibly overwhelming to master multiple domains. With AIDD's 9 pillars: each pillar removes a specific barrier that made cross-domain expertise nearly impossible.",
      studyNote: "Four developer profiles: I-Shaped (specialist), T-Shaped (one deep + broad shallow), Generalist (shallow everywhere), M-Shaped (2-4 deep domains). M-Shaped is the AIDD-enabled ideal."
    },
    {
      id: 64,
      question: "What is Pillar 5 (Linux Universal Dev Environment) and what barrier does it remove?",
      options: {
        A: "Using only Linux computers — removes Windows compatibility issues",
        B: "Bash shell standardization across all platforms (WSL2, macOS, Linux, cloud) — removes platform fragmentation so AI agents write scripts that work everywhere",
        C: "Installing Linux on all servers — removes Windows Server costs",
        D: "Learning Linux commands — removes the need for GUI tools"
      },
      correct: "B",
      explanation: "Pillar 5 = Bash standardization across Windows (WSL2), Mac, Linux, and cloud. Same commands work everywhere. AI agents can write shell scripts once that run on any machine. Removes the 'works on my machine' problem.",
      studyNote: "WSL2 (Windows Subsystem for Linux 2) is the key tool for Windows developers. It gives you a real Linux environment inside Windows, making your workflow identical to Mac/Linux developers."
    },
    {
      id: 65,
      question: "Why is Pillar 6 (Test-Driven Development) especially important in the AIDD context?",
      options: {
        A: "Tests make code run faster",
        B: "You can't manually verify every line AI writes — TDD provides quality gates that verify probabilistic AI outputs meet deterministic requirements",
        C: "Tests reduce cloud costs",
        D: "TDD is required by law for enterprise software"
      },
      correct: "B",
      explanation: "TDD is essential for AI-generated code specifically because of the probabilistic constraint. You cannot verify 500+ lines of AI-generated code manually. Tests define invariants that must hold regardless of how AI implemented them.",
      studyNote: "TDD + AI: Write tests that define what success looks like → AI generates code to pass those tests → Tests verify the probabilistic output meets deterministic requirements. This is how quality gates work in AIDD."
    },
    {
      id: 66,
      question: "What is the 'System Effect' that makes the Nine Pillars more powerful together than individually?",
      options: {
        A: "Using all nine pillars reduces costs by exactly 9x",
        B: "The pillars depend on each other — removing any single pillar creates significant gaps, and all nine together create capabilities that no subset can achieve",
        C: "Nine pillars run nine parallel processes simultaneously",
        D: "The system effect is a metaphor, not a real phenomenon"
      },
      correct: "B",
      explanation: "Pillars depend on each other: Pillar 8 (Composable Skills) needs Pillar 3 (MCP), Pillar 7 (SDD), and Pillar 2 (Markdown). Remove any single pillar and you're back to traditional development with specialist silos.",
      studyNote: "Partial adoption creates gaps; complete adoption creates advantage. 6/9 pillars = competent. 9/9 pillars = strategic asset. The completeness advantage compounds."
    },
    {
      id: 67,
      question: "What is Pillar 7 (Specification-Driven Development) and what are its native tools?",
      options: {
        A: "Writing technical documentation after coding; tool = Microsoft Word",
        B: "A methodology where Markdown specifications are the source of truth; native tools are Claude Code's capabilities: CLAUDE.md, subagents, structured interviews, and the Tasks system",
        C: "Using design specifications in Figma before coding",
        D: "Writing API specifications in OpenAPI/Swagger format"
      },
      correct: "B",
      explanation: "Pillar 7 SDD = Markdown specifications as source of truth for all development. Claude Code provides native SDD capabilities: CLAUDE.md as project constitution, subagents for research, structured interviews for refinement, Tasks system for implementation.",
      studyNote: "Pillar 7 orchestrates ALL other pillars: Uses Pillar 2 (Markdown specs), leverages Pillar 1 (AI agents), enforces Pillar 6 (TDD), deploys via Pillar 9 (cloud infrastructure)."
    },
    {
      id: 68,
      question: "What is the realistic 18-month learning pathway to all Nine Pillars?",
      options: {
        A: "All nine must be learned simultaneously in an intensive bootcamp",
        B: "Months 1-6: Pillars 1-3. Months 7-12: Pillars 4-6. Months 13-18: Pillars 7-9. Year 2+: Mastery and depth",
        C: "One pillar per year for nine years",
        D: "Only senior developers can learn all nine pillars"
      },
      correct: "B",
      explanation: "Progressive learning: M1-6 = AI agents + Markdown + MCP (foundation). M7-12 = AI-first IDEs + Linux env + TDD (integration). M13-18 = SDD + Composable Skills + Cloud deployment (orchestration). AI accelerates learning 3-5x vs solo.",
      studyNote: "You're not becoming nine separate experts — you're becoming one integrated professional. Cross-pollination means skills reinforce each other, accelerating the learning."
    },
    {
      id: 69,
      question: "What is Pillar 9 (Universal Cloud Deployment) and what specialist barrier does it remove?",
      options: {
        A: "Using cloud email services; removes IT department dependency",
        B: "Production-ready distributed systems (Kubernetes, Docker, Dapr, Kafka, Ray) — removes infrastructure complexity and deployment specialization requirement",
        C: "Hosting websites on cloud servers; removes physical server maintenance",
        D: "Using cloud storage; removes local hard drive dependency"
      },
      correct: "B",
      explanation: "Pillar 9 = Kubernetes, Docker, Dapr, Apache Kafka, Ray + AWS/Azure/GCP. Previously required DevOps specialists. AIDD makes cloud deployment accessible to developers with basic knowledge — no more 'throw it over the wall to DevOps.'",
      studyNote: "Pillar 9 connects to: Pillar 5 (Linux environments for containers), Pillar 6 (TDD through CI/CD pipelines), Pillar 7 (SDD workflows orchestrate deployment)."
    },
    {
      id: 70,
      question: "How does Maya's one-week platform (from the Nine Pillars story) illustrate 'system completeness'?",
      options: {
        A: "Maya worked 80-hour weeks and was a 10x engineer",
        B: "Maya used all nine integrated pillars that eliminated historical barriers requiring specialist silos — not harder work, but working within a complete system",
        C: "Maya had a large team working in parallel",
        D: "Maya used proprietary tools not available to others"
      },
      correct: "B",
      explanation: "Maya's one-week platform (traditionally requiring 5 specialists) demonstrates system completeness. Each pillar removed a specific barrier: AI CLI (solo work), Markdown specs (intent translation), MCP (integrations), AI IDEs (friction), Linux (consistency), TDD (quality), SDD (structure), Skills (expertise), Cloud (deployment).",
      studyNote: "The lesson isn't that Maya is extraordinary — it's that the SYSTEM is extraordinary. Anyone working within a complete 9-pillar system can achieve what previously required entire teams."
    },

    // LESSON 8: Spec-Driven Development
    {
      id: 71,
      question: "What is the 'Core Equation' of Spec-Driven Development?",
      options: {
        A: "More developers = faster development",
        B: "Vague Idea + AI = 5+ iterations of misalignment. Clear Specification + AI = 1-2 iterations of refinement",
        C: "Better hardware = better AI output",
        D: "More context = better results always"
      },
      correct: "B",
      explanation: "The Core Equation: Vague prompts force AI to guess, creating multiple misalignment cycles. Clear specifications eliminate guesswork. The bottleneck shifted from implementation to specification — your primary skill is now writing specs, not typing code.",
      studyNote: "This equation explains why learning SDD now matters: AI generates code faster than humans write it (if requirements are clear). The limiting factor is specification quality, not coding speed."
    },
    {
      id: 72,
      question: "What are the four elements of Phase 1 (Specify) in the SDD workflow?",
      options: {
        A: "Plan, Code, Test, Deploy",
        B: "Intent, Success Criteria, Constraints, Non-Goals",
        C: "Who, What, When, Where",
        D: "Requirements, Architecture, Implementation, Validation"
      },
      correct: "B",
      explanation: "Phase 1 Specify outputs a document with: (1) Intent — why this feature exists, (2) Success Criteria — what correct implementation looks like and how to measure, (3) Constraints — limits (performance, security, compliance), (4) Non-Goals — what you're explicitly NOT building.",
      studyNote: "Non-Goals are often the most important part. They prevent scope creep. When someone asks 'should we add X?' you say 'that's in our non-goals list for Phase 1 — Phase 2.' This stops feature drift."
    },
    {
      id: 73,
      question: "What is the difference between 'Vibe Coding' and Spec-Driven Development?",
      options: {
        A: "Vibe Coding is faster; SDD is for large teams only",
        B: "Vibe Coding = development by feel, no specifications, discover edge cases in production. SDD = specify first, systematic thinking, edge cases planned in advance",
        C: "Vibe Coding uses AI; SDD does not",
        D: "They are the same methodology with different names"
      },
      correct: "B",
      explanation: "Vibe Coding: open IDE, start coding, iterate reactively, 5-10 cycles fixing forgotten requirements. SDD: write specification first, make decisions upfront, 1-2 refinement cycles, edge cases planned. SDD scales to complex systems; Vibe Coding falls apart beyond 1,000 lines.",
      studyNote: "When to Vibe Code: learning a framework, throwaway prototypes (<50 lines). When SDD is essential: production features, security-critical systems, AI-assisted development, multi-component projects."
    },
    {
      id: 74,
      question: "What makes a 'good success criterion' in an SDD specification?",
      options: {
        A: "Any positive-sounding description",
        B: "Measurable and testable: '95th percentile response time < 200ms' NOT 'good performance'",
        C: "Generic aspirational goals",
        D: "Success criteria defined AFTER implementation"
      },
      correct: "B",
      explanation: "Good criteria are measurable and testable: NOT 'user-friendly interface' but 'new users complete registration in < 60 seconds without documentation.' NOT 'good performance' but '95th percentile response time < 200ms under 1,000 concurrent users.'",
      studyNote: "Every success criterion must answer: HOW WILL I KNOW IF WE SUCCEEDED? If you can't measure it, you can't validate it. If you can't validate it, you can't verify AI implemented it correctly."
    },
    {
      id: 75,
      question: "In SDD's six phases, what happens in Phase 2 (Clarify) before any planning begins?",
      options: {
        A: "Writing the code",
        B: "Identifying ambiguities and encoding answers back into the specification — edge cases, integration points, error handling, business logic",
        C: "Deploying to staging",
        D: "Hiring the development team"
      },
      correct: "B",
      explanation: "Phase 2 Clarify: identify what's underspecified (edge cases, integration points, error handling, business logic ambiguity). Encode answers back into the spec. Example: 'What happens when email service is slow?' → Add answer to spec before any planning.",
      studyNote: "Clarification eliminates surprises during implementation. AI asks clarifying questions during PLANNING not during IMPLEMENTATION — this is the key difference from vibe coding."
    },
    {
      id: 76,
      question: "What is the SDD Phase 4 (Tasks) quality gate requirement?",
      options: {
        A: "Tasks must be approved by management",
        B: "Each task has acceptance criteria, dependencies are explicit, NO task exceeds 2 hours, tasks are correctly ordered",
        C: "Tasks must be automated",
        D: "Tasks must be assigned to specific team members"
      },
      correct: "B",
      explanation: "Task Phase Gate: each task has acceptance criteria, dependencies between tasks are explicit, no task exceeds 2 hours (if it does, break it down further), and tasks are ordered correctly considering dependencies.",
      studyNote: "The '2-hour rule' for tasks is practical AI guidance: tasks longer than 2 hours are too complex for a single AI execution cycle. Break them down until each is independently achievable."
    },
    {
      id: 77,
      question: "What is the common SDD 'Mistake 3: Skipping Non-Goals'?",
      options: {
        A: "Forgetting to test the code",
        B: "Not explicitly stating what you're NOT building — scope creeps into every conversation as 'should we add X?'",
        C: "Using AI for implementation",
        D: "Writing specs too early"
      },
      correct: "B",
      explanation: "Without explicit non-goals, scope creeps. Every conversation becomes 'should we add X?' Non-goals create a policy: 'That's in our non-goals list for Phase 1. We'll consider it for Phase 2.' This prevents feature creep from derailing focused delivery.",
      studyNote: "Four SDD mistakes: (1) Writing spec AFTER code, (2) Vague success criteria, (3) Skipping non-goals, (4) Treating specs as static. All four lead to the same outcome: iteration that could have been avoided."
    },
    {
      id: 78,
      question: "How does SDD change the AI collaboration dynamic compared to vibe coding?",
      options: {
        A: "SDD uses more AI tools",
        B: "AI asks clarifying questions during PLANNING phase (not implementation) — then executes against a complete specification with 1 iteration instead of 5+",
        C: "SDD requires AI to write the specification",
        D: "SDD makes AI faster"
      },
      correct: "B",
      explanation: "With SDD: You write spec → AI asks clarifying questions upfront → AI generates complete implementation. Without SDD: You give vague idea → AI guesses → You say 'I forgot X' → AI revises → You say 'Oh, also Y' → 5 iterations later...",
      studyNote: "The difference: AI asks clarifying questions during PLANNING (cheap), not during IMPLEMENTATION (expensive in time and tokens). Front-load the thinking."
    },
    {
      id: 79,
      question: "What are the three categories of 'Completeness' questions for a good SDD specification?",
      options: {
        A: "Easy, Medium, Hard requirements",
        B: "Functional Requirements (inputs, outputs, edge cases, states) + Non-Functional Requirements (performance, security, compliance, scale) + Integration Requirements (external services, error handling, data formats)",
        C: "Must-have, Should-have, Nice-to-have",
        D: "Frontend, Backend, Database requirements"
      },
      correct: "B",
      explanation: "A complete spec covers three categories: Functional (all inputs/outputs/edge cases/states), Non-Functional (performance/security/compliance/scalability), Integration (external services, failure modes, data formats, authentication). Missing any category = gaps that surface during implementation.",
      studyNote: "Integration Requirements are most commonly skipped. 'What happens when service X is slow or unavailable?' is almost always worth asking — and almost always has a non-obvious answer."
    },
    {
      id: 80,
      question: "What is the Phase 6 (Validate) quality gate and why is it non-optional in AIDD?",
      options: {
        A: "Optional code review that can be skipped for simple features",
        B: "Verifying all success criteria met, all constraints satisfied, all edge cases tested, documentation updated — non-optional because probabilistic AI outputs MUST be verified against deterministic requirements",
        C: "Performance testing only",
        D: "Security audit by a third party"
      },
      correct: "B",
      explanation: "Phase 6 Validate is non-optional because of the probabilistic LLM constraint. AI generates confident-looking code that may miss edge cases or subtle bugs. Validation is the quality control gate that confirms probabilistic output matches deterministic specifications.",
      studyNote: "Validation Checklist: all success criteria met, all constraints satisfied (performance, security), all edge cases tested, code follows project patterns, tests pass, documentation updated, stakeholder sign-off."
    },

    // LESSON 9: Synthesis - Digital FTE Vision
    {
      id: 81,
      question: "What distinguishes a 'session-based tool' from a true 'Digital FTE'?",
      options: {
        A: "Digital FTEs cost more",
        B: "A tool waits for a prompt; a Digital FTE monitors its domain, identifies needs, and executes solutions 24/7 with the reliability expected from a human team member",
        C: "Digital FTEs are hosted in the cloud",
        D: "Tools use older AI models; Digital FTEs use newer ones"
      },
      correct: "B",
      explanation: "The FTE Threshold: it's not what the agent CAN do but HOW it exists. Tool = waits for prompts. Digital FTE = monitors its domain autonomously 24/7, identifies needs without being asked, executes with human-teammate reliability.",
      studyNote: "The four components of a Digital FTE: General Model (brain: reasoning), MCP & Tooling (hands: access), Agent Skills (training: SOPs + guardrails), Autonomous Loop (shift: 24/7 without 'Start' command)."
    },
    {
      id: 82,
      question: "What is the 'Amplification Effect' that makes discipline MORE critical in the AI era (not less)?",
      options: {
        A: "AI amplifies compute power",
        B: "AI amplifies both good AND bad habits: clear specifications + AI = excellent results fast; vague requirements + AI = terrible results fast",
        C: "AI amplifies team size",
        D: "AI amplifies only good habits"
      },
      correct: "B",
      explanation: "AI is an amplifier: Clear specs + AI = excellent results, fast. Vague requirements + AI = terrible results, fast. Test-first + AI = reliable code, faster. No testing + AI = extremely fragile code, multiplied. The amplifier doesn't care about direction.",
      studyNote: "This is the core insight of the synthesis: 'AI doesn't make discipline optional. AI makes discipline CRITICAL.' Vibe Coding + AI = amplified chaos. SDD + AI = amplified excellence."
    },
    {
      id: 83,
      question: "How can a General Agent (like Claude Code) become a Digital FTE?",
      options: {
        A: "By buying a premium subscription",
        B: "By moving from 'chat box' to production environment: augmenting with Agent Skills + MCP, and deploying to run autonomously 24/7",
        C: "By connecting to more databases",
        D: "By training it on custom data"
      },
      correct: "B",
      explanation: "A General Agent becomes a Digital FTE when moved out of the chat box: augmented with Agent Skills (expertise/training) + MCP (hands/tools), and deployed to run autonomously 24/7 — monitoring triggers and taking action without a human 'Start' command.",
      studyNote: "You don't always need to build a Custom Agent from scratch. Sometimes augmenting a General Agent with the right Skills + MCP connections and deploying it autonomously is sufficient for Digital FTE status."
    },
    {
      id: 84,
      question: "According to the Chapter 12 synthesis, what is 'Path B' — the path this book teaches?",
      options: {
        A: "Use AI as a faster keyboard and vibe code your way through projects",
        B: "Master the Agent Factory paradigm, write clear specifications, build Digital FTEs that reliably handle specialized functions, and multiply your capacity systematically",
        C: "Avoid AI and maintain traditional development practices",
        D: "Use AI only for testing and documentation"
      },
      correct: "B",
      explanation: "Path A = treat AI as faster keyboard, vibe code, watch technical debt compound. Path B = master Agent Factory, write clear specs, build Digital FTEs, multiply capacity systematically. The book teaches Path B — the disciplined, systematic approach.",
      studyNote: "The Multiplier Effect: clear specs → precise AI execution → reliable Custom Agents → Digital FTEs → multiplied capacity → tackle larger problems → require better specs → virtuous cycle. Path B compounds."
    },
    {
      id: 85,
      question: "What is the 'Vibe Coding + AI = Amplified Chaos' warning about?",
      options: {
        A: "AI makes vibe coding too easy",
        B: "Without specifications, AI generates confident-looking code with subtle bugs faster than you can catch them — technical debt compounds invisibly",
        C: "Vibe coding only works for small projects",
        D: "AI cannot work without specifications"
      },
      correct: "B",
      explanation: "Vibe Coding + AI: each iteration introduces subtle bugs, nobody knows exactly what the system does, changes break things unexpectedly, technical debt compounds invisibly, codebase becomes unmaintainable — and AI generates all of this FASTER than you can catch it.",
      studyNote: "The dangerous part: Vibe Coding + AI feels productive. Features appear quickly. But the hidden debt accumulates at AI speed rather than human speed — making it catastrophically harder to fix later."
    },

    // LESSON 10: Selling Agentic AI Services
    {
      id: 86,
      question: "What is the 'Gen AI Paradox' described in the McKinsey 2025 survey?",
      options: {
        A: "AI is getting more expensive despite wider adoption",
        B: "More than 75% of organizations use gen AI in at least one function, yet a similar share report no material impact on earnings",
        C: "AI generates paradoxical outputs",
        D: "Enterprises want AI but can't afford it"
      },
      correct: "B",
      explanation: "The Gen AI Paradox: broad adoption (75%+ using gen AI) with limited bottom-line results (75%+ report no material earnings impact). This creates massive opportunity — enterprises are frustrated with AI that promises everything but delivers little measurable value.",
      studyNote: "The Gen AI Paradox is your opening sales argument: 'You've been using gen AI but not seeing results. Here's why agentic AI is different — it doesn't just assist, it completes entire workflows and delivers measurable outcomes.'"
    },
    {
      id: 87,
      question: "According to McKinsey's 2025 survey, what percentage of C-suite executives are already running agentic AI pilots?",
      options: {
        A: "30%",
        B: "50%",
        C: "65%",
        D: "80%+"
      },
      correct: "D",
      explanation: "80%+ of C-suite executives are running agentic AI pilots. 12% have scaled deployments. 50% plan significant investment in the next 6 months. This is not a future trend — it's the current reality you're selling into.",
      studyNote: "This data validates your market timing: enterprises are already piloting agentic AI (they're not skeptical), but most haven't seen ROI (they need your help to do it right). Perfect entry point."
    },
    {
      id: 88,
      question: "What are the Four Value Propositions for selling agentic AI to enterprises?",
      options: {
        A: "Cheap, Fast, Reliable, Scalable",
        B: "Agentic AI Enabler, Packaged Agent Implementer, Custom Agent Developer, End-to-End Workflow Disruptor",
        C: "Consultant, Developer, Trainer, Manager",
        D: "SaaS, Platform, API, Service"
      },
      correct: "B",
      explanation: "Four positions: (1) Enabler — infrastructure and platforms, (2) Implementer — deploying pre-built solutions, (3) Custom Developer — bespoke industry-specific solutions, (4) Workflow Disruptor — complete business transformation. Each maps to a competitive layer in Snakes & Ladders.",
      studyNote: "McKinsey terminology: Enabler = infrastructure partner, Implementer = implementation partner, Custom Developer = solutions partner, Disruptor = transformation partner."
    },
    {
      id: 89,
      question: "What are the three core challenges enterprises face with agentic AI that create your selling opportunity?",
      options: {
        A: "Budget, Timeline, Approval",
        B: "Integration Complexity, Limited Technical Expertise, Security Vulnerabilities",
        C: "Finding vendors, Negotiating contracts, Managing SLAs",
        D: "Data storage, Processing power, Network bandwidth"
      },
      correct: "B",
      explanation: "Three core enterprise challenges: (1) Integration Complexity — connecting AI to legacy systems, (2) Limited Technical Expertise — skills gap in LLMs and agent architecture, (3) Security Vulnerabilities — autonomous agents taking actions create new attack surfaces.",
      studyNote: "These three challenges are your value proposition. Lead with whichever matches the buyer's pain: CIO? → Integration + Security. COO? → Technical expertise gap. CFO? → All three drive ROI."
    },
    {
      id: 90,
      question: "What pricing model do 70%+ of enterprises prefer for agentic AI services?",
      options: {
        A: "Time-and-materials (hourly rates)",
        B: "Per-user subscription",
        C: "Outcome-based pricing (gain-share, fixed-price, subscription tied to results)",
        D: "Annual license fees"
      },
      correct: "C",
      explanation: "70%+ of enterprises prefer outcome-based pricing over traditional time-and-materials. New models: (1) Subscription per 'pod' (engineers + AI agents), (2) Fixed-price for clear deliverables, (3) Gain-share where fees are tied to measurable savings or productivity gains.",
      studyNote: "Responding to 'we don't have budget' objection: 'We offer gain-share arrangements where our fees are tied to your measurable savings. If we don't deliver value, you don't pay full price.'"
    },
    {
      id: 91,
      question: "What is the 'Shift from IT to Business-Led Buying' in enterprise agentic AI sales?",
      options: {
        A: "IT departments now have unlimited budgets",
        B: "Buying power has shifted from CIO to COO, CFO, Business Unit Leaders, and CHRO — requiring consultative selling and domain knowledge",
        C: "Business users now do their own IT procurement",
        D: "IT is being eliminated as a function"
      },
      correct: "B",
      explanation: "The CIO is no longer the only decision-maker. Now you need to convince COO (efficiency), CFO (ROI), Business Unit Leaders (competitive advantage), and CHRO (workforce transformation). Different language, different metrics, different success criteria for each.",
      studyNote: "The four sales pitches (COO, CFO, CIO, CEO) represent this shift. Each buyer needs to hear their specific concern addressed first: COO=efficiency, CFO=ROI, CIO=integration+security, CEO=strategic advantage."
    },
    {
      id: 92,
      question: "What does McKinsey's research show about the percentage of enterprise roles' work that agents could handle in 3 years?",
      options: {
        A: "5-10%",
        B: "15-30%",
        C: "50-60%",
        D: "90-100%"
      },
      correct: "B",
      explanation: "Enterprises believe 15-30% of their current roles' work could be taken on by agents over the next three years. This is NOT full replacement but augmentation — humans shift from execution (monitoring, processing) to enablement (strategy, stakeholder engagement).",
      studyNote: "Use this data when addressing the 'replacing jobs' objection: '15-30% of tasks, not 100% of roles. Your people shift to higher-value work.' This is augmentation framing, not displacement framing."
    },
    {
      id: 93,
      question: "What are the five major industries driving 70%+ of the agentic AI market opportunity?",
      options: {
        A: "Retail, Education, Media, Transportation, Real Estate",
        B: "Financial services, Healthcare, Technology, Telecommunications, Manufacturing",
        C: "Government, Military, Energy, Agriculture, Mining",
        D: "Entertainment, Sports, Tourism, Food, Fashion"
      },
      correct: "B",
      explanation: "70%+ of the $100-400 billion opportunity is concentrated in: Financial Services, Healthcare, Technology, Telecommunications, and Manufacturing. These industries have the highest data density, regulatory complexity, and process automation opportunity.",
      studyNote: "Pick ONE of these five as your vertical focus. Domain expertise + vertical specialization + AAIF standards = defensible position that incumbents can't quickly replicate."
    },
    {
      id: 94,
      question: "What is the 'Shadow Mode → Augmented Decision-Making → Selective Automation' deployment progression?",
      options: {
        A: "A software deployment strategy using canary releases",
        B: "The three-phase enterprise deployment: (1) agent recommends but humans decide, (2) humans use agent input, (3) agent handles low-risk scenarios autonomously",
        C: "A pricing model progression from free to premium",
        D: "A developer hiring progression"
      },
      correct: "B",
      explanation: "Enterprise deployment phases: Phase 1 (Weeks 1-4): Shadow Mode — agent runs, humans decide, measure alignment. Phase 2 (Weeks 5-8): Augmented — humans use agent input but still decide. Phase 3 (Weeks 9+): Selective automation for high-confidence scenarios.",
      studyNote: "This progression builds enterprise trust. Clients appreciate transparency: 'In month 1, we'll start at 78% accuracy with human oversight. By month 6, we'll hit 94% accuracy and move to autonomous mode for routine cases.'"
    },
    {
      id: 95,
      question: "What five Foundational Capabilities must leading agentic AI service providers build according to McKinsey?",
      options: {
        A: "Marketing, Sales, Support, Finance, Legal",
        B: "Reimagine Positioning, Build Proprietary Solutions, Lead with Consultative GTM, Redesign Operating Model, Reinvent Commercial Models",
        C: "Hire experts, Build demos, Get certifications, Win awards, Publish case studies",
        D: "Cloud, Mobile, AI, Data, Security specializations"
      },
      correct: "B",
      explanation: "Five capabilities: (1) Reimagine Positioning around agentic-first opportunities, (2) Build Proprietary Solutions (modular agentic architecture), (3) Lead with Consultative Domain-Driven GTM, (4) Redesign Operating Model for human-agent collaboration, (5) Reinvent Commercial Models aligned to impact.",
      studyNote: "Capability 3 (Consultative GTM) is the most commonly missed: 'Move from selling products to solving business problems. Become a trusted advisor, not just a vendor.' Domain specificity is a critical success factor."
    },

    // Additional cross-topic questions
    {
      id: 96,
      question: "What is the 'Convergent Validation' principle for evaluating technology claims?",
      options: {
        A: "Using multiple AI models to validate the same claim",
        B: "Independent sources (academia, surveys, startups, financial decisions) reaching the same conclusion — stronger than any single-source claim",
        C: "Running the same AI query multiple times",
        D: "Having multiple team members review the same code"
      },
      correct: "B",
      explanation: "Convergent validation = independent sources reaching the same conclusion. ICPC (academic), Stack Overflow survey (third-party research), Y Combinator startups (entrepreneur economics), Workday acquisition (financial decisions) — all pointing to the same AI inflection point.",
      studyNote: "Use convergent validation to evaluate ALL technology claims: Who says this? What are their incentives? Is this single-source or multi-source? Academic + survey + startup + enterprise = genuinely validated."
    },
    {
      id: 97,
      question: "In the DORA 2025 Report, what is the median daily AI usage among development professionals?",
      options: {
        A: "30 minutes",
        B: "1 hour",
        C: "2 hours",
        D: "4 hours"
      },
      correct: "C",
      explanation: "DORA 2025: 90% adoption rate (up 14% YoY), 2 hours/day median usage. Two hours per day isn't occasional use — that's roughly one-quarter of the workday, representing foundational infrastructure like email or version control.",
      studyNote: "The 2-hours/day figure signals that AI has become foundational infrastructure, not an experiment. Developers who aren't using AI 2 hours/day are falling behind the median professional."
    },
    {
      id: 98,
      question: "What is the YC Winter 2025 batch signal about AI-native development?",
      options: {
        A: "5% of startups used AI-generated code",
        B: "25% of startups incorporated AI-generated code as their primary development approach, with some reporting 95% of codebase written by AI",
        C: "All YC startups were AI companies",
        D: "YC rejected all non-AI startups"
      },
      correct: "B",
      explanation: "Y Combinator Winter 2025: 25% of startups used AI-generated code as primary approach, some reporting 95% of codebase written by AI. These are venture-backed companies betting their entire business on AI-native development because it's faster and more scalable.",
      studyNote: "This is entrepreneur validation — founders risking capital choose AI-native development. Not because of hype, but because it actually works and ships faster than traditional coding."
    },
    {
      id: 99,
      question: "What is the opportunity window for the AI-native development transition and why does timing matter?",
      options: {
        A: "The window is already closed — you're too late",
        B: "We are at year 1-2 of a 3-5 year window; learning now means learning during the specification-writing phase when you can shape methodology and expertise compounds fastest",
        C: "The window opens in 2028",
        D: "There is no window — AI will always be learnable"
      },
      correct: "B",
      explanation: "We're at year 1-2 of the AI-native transition (2026). Historical pattern: Web (3-5yr window), Mobile (3-5yr window), Cloud (3-5yr window). Early adopters gain permanent advantages. Learning now = shaping best practices. Waiting until 2027-28 = learning someone else's settled conventions.",
      studyNote: "Previous transition windows: Web developers in 1996-98 became industry leaders. Mobile iOS devs in 2009 had massive advantages. Early AWS engineers shaped the era. You are in the equivalent moment right now."
    },
    {
      id: 100,
      question: "What is the complete Agent Factory cycle from raw requirement to ongoing production?",
      options: {
        A: "Plan → Build → Deploy → Forget",
        B: "Incubation (weeks 1-2: explore with General Agent) → Crystallization (week 3: extract specs) → Specialization (weeks 4-5: build Custom Agent) → Production (week 6+: run at scale) → Continued Evolution (ongoing: Incubator improves Specialist)",
        C: "Requirements → Design → Development → Testing → Launch",
        D: "Idea → Prototype → MVP → Scale"
      },
      correct: "B",
      explanation: "The complete Agent Factory cycle: Phase 1 Incubation (use Claude Code to explore, discover requirements), Phase 2 Crystallization (extract learnings into specs), Phase 3 Specialization (build Custom Agent with SDK), Phase 4 Production (run at scale), Phase 5 Continued Evolution (General Agent improves Specialist using production data).",
      studyNote: "The factory never stops. The General Agent doesn't retire after creating a Specialist — it analyzes failures, redesigns knowledge bases, prototypes new capabilities, and builds adjacent Specialists. This is the perpetual improvement loop."
    }
  ]
}
