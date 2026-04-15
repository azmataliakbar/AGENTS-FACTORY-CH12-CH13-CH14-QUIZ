import { Chapter } from '../types/quiz'

export const chapter14: Chapter = {
  id: 'ch14',
  number: 14,
  title: 'Working with General Agents: Claude Code & Cowork',
  description: 'Master Claude Code and Cowork — from installation to Agent Skills and enterprise strategy',
  theme: {
    primary: 'emerald-600',
    secondary: 'emerald-400',
    gradient: 'from-emerald-500 to-emerald-800',
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    badge: 'bg-emerald-100 text-emerald-700',
    button: 'bg-emerald-600 hover:bg-emerald-700',
    correct: 'bg-green-100 border-green-500 text-green-800',
    wrong: 'bg-red-100 border-red-500 text-red-800',
    timer: 'bg-emerald-600',
    timerWarn: 'bg-yellow-500',
    timerDanger: 'bg-red-600',
  },
  questions: [

    // SECTION A: Claude Code Essentials — Origin Story
    {
      id: 1,
      question: "Who created Claude Code and what was the original experiment that led to its creation?",
      options: { A: "Sam Altman — connecting ChatGPT to GitHub", B: "Boris Cherny — joined Anthropic in September 2024 and gave Claude direct access to the filesystem, discovering it could explore and understand codebases autonomously", C: "Sundar Pichai — integrating Gemini with VS Code", D: "Satya Nadella — creating GitHub Copilot's agentic mode" },
      correct: "B",
      explanation: "Boris Cherny joined Anthropic in September 2024 and gave Claude filesystem access. Instead of just answering questions better, Claude started exploring — reading files, following imports, understanding project structure. This revealed the 'Product Overhang': the capability already existed inside Claude, waiting for filesystem access.",
      studyNote: "The origin story insight: Claude didn't need to become smarter. It needed a product that let it actually SEE what developers were working on. The capability existed; the interface was missing."
    },
    {
      id: 2,
      question: "What is the 'Product Overhang' concept that Boris Cherny discovered?",
      options: { A: "Too many AI products in the market", B: "The capability to be a genuine development partner already existed inside Claude — it was waiting to be unlocked by filesystem access, not by making the model smarter", C: "Overflow of data in the product pipeline", D: "Products that have been discontinued" },
      correct: "B",
      explanation: "Product Overhang = latent AI capabilities waiting for the right product interface to unlock them. Claude could already reason, plan, and execute — it just needed to see the actual codebase. Filesystem access was the key that unlocked the waiting capability.",
      studyNote: "Boris Cherny's discovery: 'This wasn't a feature request being fulfilled. This was a hidden capability being unlocked.' The Product Overhang insight applies broadly: look for AI capabilities that exist but lack the right interface."
    },
    {
      id: 3,
      question: "What were Claude Code's adoption statistics at Anthropic after internal release (November 2024)?",
      options: { A: "5% adoption, gradual growth", B: "20% on day one, 50% by day five, 80%+ daily by May 2025 launch. PR throughput jumped 67% and engineers averaged 5 pull requests/day vs typical 1-2.", C: "100% forced adoption across all engineers", D: "10% adoption after 6 months" },
      correct: "B",
      explanation: "Internal Anthropic results: 20% adoption day one, 50% by day five, 80%+ daily by May 2025 public launch. PR throughput jumped 67%. Engineers averaged 5 pull requests/day (vs 1-2 typical). $500M annual run-rate by mid-2025 (almost entirely word-of-mouth), $1B by November 2025.",
      studyNote: "These numbers are significant: the exponential adoption curve (20% → 50% → 80%) within days suggests the tool solved a genuine pain point. Word-of-mouth growth to $1B signals product-market fit."
    },
    {
      id: 4,
      question: "What is the fundamental difference between PASSIVE AI (like ChatGPT without file access) and AGENTIC AI (like Claude Code)?",
      options: { A: "Agentic AI is just faster", B: "Passive AI: you describe code, AI suggests generically, you copy-paste and adapt. Agentic AI: you describe goal, AI reads your actual files, understands patterns, proposes specific changes, executes, runs tests, iterates.", C: "Passive AI uses older models", D: "Agentic AI costs more money" },
      correct: "B",
      explanation: "Passive AI = consultant on the phone (doesn't see your screen). Agentic AI = pair programmer looking at your code. The difference: passive AI guesses from description; agentic AI works from actual files, running tests and iterating in real-time.",
      studyNote: "The analogy: 'Passive AI is a consultant on the phone (doesn't see your screen). Agentic AI is a pair programmer looking at your code.' This contrast explains why filesystem access was revolutionary."
    },
    {
      id: 5,
      question: "What percentage of Claude Code itself was written by Claude Code?",
      options: { A: "10%", B: "50%", C: "Approximately 90% of Claude Code was written by Claude Code itself", D: "25%" },
      correct: "C",
      explanation: "Approximately 90% of Claude Code was written by Claude Code. Not because AI is suddenly brilliant, but because the agentic model gives it the ACCESS it needs. When AI can read code, understand patterns, run tests, and iterate — it becomes capable of complex work.",
      studyNote: "This is the ultimate demonstration of the Agent Factory paradigm: General Agent (Claude Code) building Custom Agents and products. The tool that built itself is proof of the capability."
    },
    {
      id: 6,
      question: "What is 'Cowork' and how does it differ from Claude Code?",
      options: { A: "Cowork is a project management tool unrelated to Claude", B: "Cowork is the same Claude Agent SDK with filesystem access, but wrapped in a desktop GUI interface for knowledge workers (non-developers) instead of the terminal CLI for developers", C: "Cowork is an older version of Claude Code", D: "Cowork handles only document editing" },
      correct: "B",
      explanation: "Cowork (launched January 2026): same agent architecture as Claude Code, same filesystem access paradigm, same Claude Agent SDK — but wrapped in the familiar Claude Desktop interface instead of terminal/CLI. Target: knowledge workers who struggle with the terminal.",
      studyNote: "Claude Code vs Cowork comparison: Interface (Terminal/CLI vs Desktop GUI), Target User (Developers vs Knowledge Workers), Best For (Building software vs Documents/data/organization). Same foundation, different interface."
    },
    {
      id: 7,
      question: "Why is TERMINAL INTEGRATION critical for Claude Code's agentic model?",
      options: { A: "The terminal looks professional", B: "Terminal = where agentic AI actually works: Claude reads actual files directly (no copy-paste), runs tests and sees failures, adjusts in real-time. Changes go through Git (reviewable). Every action is visible — you're reviewing proposals, not trusting a black box.", C: "Terminal is required for AI models to function", D: "Terminal integration reduces costs" },
      correct: "B",
      explanation: "Terminal enables the full agentic loop: reads actual files directly → runs tests → sees failures → adjusts in real-time. Git integration means every change is reviewable before execution. Transparency: you review proposals, you don't trust a black box.",
      studyNote: "The terminal is NOT just a preference — it's structurally necessary for agentic AI. File access + command execution + git integration = the three pillars of Claude Code's capability."
    },
    {
      id: 8,
      question: "What is an 'Agent Skill' (SKILL.md) and what makes it potentially valuable as intellectual property?",
      options: { A: "A tutorial about AI skills", B: "Encoded expertise — a SKILL.md document that teaches Claude a precise procedure, reasoning pattern, or domain knowledge. Your domain expertise encoded as a Skill = intellectual property you can sell or license.", C: "A Claude Code configuration file", D: "A Python package for AI development" },
      correct: "B",
      explanation: "Agent Skills = encoded expertise. A Skill is a 'plugin for intelligence' — you can create it yourself. Domain expertise (financial audits, legal review, sales outreach) encoded as SKILL.md = potential product. Every Skill built is a potential revenue source.",
      studyNote: "From Chapter 12: Skills provide 'training' to the agent (the hands are MCP). Chapter 14 makes this concrete: your Skill file IS your expertise monetized. The chapter shows how Skills become Digital FTE products."
    },
    {
      id: 9,
      question: "How does CLAUDE.md relate to the LLM Statelessness constraint from Chapter 12?",
      options: { A: "CLAUDE.md is unrelated to statelessness", B: "CLAUDE.md is the direct solution to statelessness — because LLMs forget everything between sessions, CLAUDE.md provides persistent project context (tech stack, conventions, goals) that gets loaded fresh into every Claude Code session.", C: "CLAUDE.md is only for Claude's preferences", D: "CLAUDE.md replaces all other context files" },
      correct: "B",
      explanation: "CLAUDE.md = the practical implementation of solving statelessness. Every session starts fresh (stateless), but CLAUDE.md re-injects essential project context automatically. This eliminates repetitive context-sharing and establishes persistent team memory.",
      studyNote: "CLAUDE.md is Claude Code's version of AGENTS.md — the project constitution. Chapter 12 explained WHY it exists (statelessness). Chapter 14 explains HOW to write one effectively."
    },
    {
      id: 10,
      question: "What is the key distinction between General Agents (Claude Code) and Custom Agents (SDK-built) in terms of use cases?",
      options: { A: "General Agents are always better", B: "General Agents = senior consultant for novel problems, debugging, exploration (flexible, instant setup). Custom Agents = factory machine for repetitive workflows, customer-facing tasks (optimized, takes weeks to build).", C: "Custom Agents are always better", D: "There is no practical difference" },
      correct: "B",
      explanation: "Table from lesson: General Agent (Claude Code) = handles anything, flexible, instant setup, best for novel problems. Custom Agent (SDK-built) = one specific task, optimized, takes weeks, best for repetitive customer-facing workflows. KEY INSIGHT: you use Claude Code (General) to BUILD Custom Agents.",
      studyNote: "The Agent Factory insight: General Agents are builders, Custom Agents are products. You use Claude Code to discover requirements, then build a Custom Agent for production. Chapter 14 teaches the General Agent side; later chapters cover Custom Agent SDKs."
    },

    // SECTION A continued: Installation, Hello World, CLAUDE.md
    {
      id: 11,
      question: "What are the two main authentication paths for Claude Code?",
      options: { A: "Free trial and enterprise only", B: "Path 1: Official Claude Pro/Max subscription (direct Anthropic API). Path 2: Free backends via OpenRouter, Gemini, or DeepSeek (third-party model routing).", C: "GitHub login and Google login only", D: "Only the official Anthropic subscription" },
      correct: "B",
      explanation: "Two paths: (1) Official — Claude Pro/Max subscription, authenticated via Anthropic directly. (2) Free — use OpenRouter (routes to multiple models), Google Gemini API (free tier), or DeepSeek (cost-effective). Both give you Claude Code's agentic capabilities.",
      studyNote: "For GIAIC students: if you can't afford Pro, the free backends (especially OpenRouter and Gemini) give you Claude Code functionality. The tool works the same way — only the underlying model differs."
    },
    {
      id: 12,
      question: "What are the key SLASH COMMANDS in Claude Code's CLI interface?",
      options: { A: "Claude Code has no slash commands", B: "/help (show commands), /clear (reset conversation), /compact (compress context), /review (trigger code review), /quit or /exit (exit session). These control the session workflow.", C: "Only /run and /stop commands exist", D: "Slash commands are only for advanced users" },
      correct: "B",
      explanation: "Claude Code CLI slash commands control session workflow. Key ones: /help (show available commands), /clear (reset conversation history), /compact (compress context when it gets long), /quit or /exit (end session). Understanding these is essential for 'Hello Claude: Your First Conversation.'",
      studyNote: "The permission loop is also key: Claude Code asks for your approval before executing file changes, running commands, or making other actions. You review and approve — maintaining the human-in-the-loop control."
    },
    {
      id: 13,
      question: "What goes in a CLAUDE.md file and what sections are typically included?",
      options: { A: "Just the project name", B: "Project overview, tech stack, coding conventions, build/test commands, architecture decisions, current goals, and team norms. Content that Claude needs to know every session to work effectively on the project.", C: "Only security constraints", D: "CLAUDE.md contains only API keys" },
      correct: "B",
      explanation: "CLAUDE.md = project constitution. Typical sections: ## Project Overview, ## Tech Stack, ## Architecture, ## Code Style (conventions), ## Build and Test Commands, ## Current Focus, ## Team Norms. Everything Claude needs to know each fresh session without being told repeatedly.",
      studyNote: "CLAUDE.md vs AGENTS.md distinction: CLAUDE.md is Claude Code-specific (loaded automatically by Claude Code). AGENTS.md is the industry-wide open standard (loaded by any compliant agent). Both solve statelessness but in different scopes."
    },
    {
      id: 14,
      question: "What is 'Teaching Claude Your Way of Working' (Lesson 7) about?",
      options: { A: "Training the AI model on your data", B: "Using custom instructions to align Claude's behavior with your personal or team standards — communication style, output format preferences, workflow patterns, and decision-making criteria specific to your work.", C: "Changing Claude's underlying AI model", D: "Teaching Claude to use different programming languages" },
      correct: "B",
      explanation: "Custom instructions = personalizing Claude's behavior. You define: how you prefer responses structured, your team's coding style, which patterns to avoid, how verbose explanations should be. This aligns Claude with your standards without repeated instruction every session.",
      studyNote: "This is the 'how' behind CLAUDE.md. Teaching Claude your way means encoding your preferences once in CLAUDE.md rather than repeating them every session. It's the persistent memory solution for working style."
    },
    {
      id: 15,
      question: "What is the 'Permission Loop' in Claude Code and why is it important?",
      options: { A: "An infinite loop bug in Claude Code", B: "Claude Code asks for explicit user approval before executing file changes, running commands, or taking other actions. You review proposals and approve — maintaining human oversight while allowing autonomous execution.", C: "A security feature that blocks all actions", D: "A loop that keeps running the same command" },
      correct: "B",
      explanation: "Permission Loop = human-in-the-loop control. Claude proposes actions, shows you exactly what it wants to do, and waits for approval. This makes Claude Code transparent (you see every action) and safe (you can reject harmful actions).",
      studyNote: "The permission loop connects to Chapter 12's 'Director' role in the Incubator stage: Director provides intent, agent executes, Director reviews and course-corrects. The permission loop is the mechanism for 'Review the Work' and 'Course Correct.'"
    },

    // SECTION B: Skills, Subagents, and MCP
    {
      id: 16,
      question: "What is the three-component prompt pattern for Agent Skills (Persona + Questions + Principles)?",
      options: { A: "Name + Description + Code", B: "Persona (who Claude is in this skill context), Questions (diagnostic questions to gather context before acting), Principles (decision rules and constraints that govern how the skill operates)", C: "Header + Body + Footer", D: "Input + Process + Output" },
      correct: "B",
      explanation: "Skill prompt pattern: (1) Persona — defines Claude's role/expertise ('You are a senior financial analyst with 15 years of experience...'), (2) Questions — what to ask before acting ('First, ask about the company's industry, size...'), (3) Principles — rules that govern execution ('Never recommend specific investments; always cite sources...').",
      studyNote: "This three-part pattern from Lesson 7-8 structures Skills effectively. Persona sets context and expertise level. Questions ensure Claude gathers needed information before acting. Principles encode your domain judgment and constraints."
    },
    {
      id: 17,
      question: "When does Claude Code automatically delegate to SUBAGENTS?",
      options: { A: "Claude Code never uses subagents", B: "For complex tasks requiring specialized capabilities — Claude recognizes when a task benefits from parallel specialized agents (e.g., one subagent searches docs, another analyzes code, another runs tests) and orchestrates them automatically.", C: "Only when explicitly told to use subagents", D: "Subagents are only available in enterprise versions" },
      correct: "B",
      explanation: "Subagent orchestration (Lesson 11): Claude Code automatically delegates to specialized agents for complex tasks. Example: debugging a complex issue might spawn one subagent to search documentation, another to analyze the codebase, another to run tests — coordinated automatically.",
      studyNote: "This is the Agent Factory's incubator in action: your General Agent (Claude Code) dynamically spawning specialized subagents as needed. You don't need to configure this — Claude Code decides when it's beneficial."
    },
    {
      id: 18,
      question: "What is 'Compiling MCP Servers to Skills' (Lesson 13) and what problem does it solve?",
      options: { A: "Converting JavaScript MCP servers to Python", B: "Compressing MCP server documentation/capabilities into efficient SKILL.md files — achieving 80-98% token reduction compared to loading full MCP specs every session. The agent loads the skill (summary) not the full server docs.", C: "Running MCP servers locally instead of remotely", D: "Combining multiple MCP servers into one" },
      correct: "B",
      explanation: "Problem: loading full MCP server documentation every session wastes tokens. Solution: compile the MCP server's key patterns into a SKILL.md file. The skill contains: when to use this MCP server, key primitives, common patterns. Result: 80-98% token reduction while preserving capability.",
      studyNote: "This connects to Chapter 12's Progressive Disclosure: instead of loading all MCP documentation upfront, compile the essential knowledge into a skill that loads only when needed. Efficiency without capability loss."
    },
    {
      id: 19,
      question: "What is the 'Configuration Hierarchy' (Settings hierarchy, Lesson 14) in Claude Code?",
      options: { A: "There is only one settings file", B: "Settings have precedence: Local project settings (highest priority) → User home settings → System-wide settings. More specific settings override more general ones. This enables team-wide defaults with individual overrides.", C: "All settings are equal in priority", D: "Only the last-written settings apply" },
      correct: "B",
      explanation: "Settings hierarchy: project-level CLAUDE.md overrides user-level settings which override system-level settings. This enables: team standards (system-level), personal preferences (user-level), project-specific rules (project-level). Same pattern as AGENTS.md hierarchy from Chapter 12.",
      studyNote: "The hierarchy enables teams: company-wide coding standards at system level, personal workflow preferences at user level, project-specific requirements at project level. Team members get consistency + flexibility."
    },
    {
      id: 20,
      question: "What are HOOKS in Claude Code (Lesson 15) and what can they automate?",
      options: { A: "Git hooks for version control", B: "Event-driven automation triggers: custom behaviors that fire automatically when specific events occur (before/after file write, before/after command, on error). Example: auto-run tests after any code file is saved.", C: "UI hooks for the Claude interface", D: "Hooks are external web API calls" },
      correct: "B",
      explanation: "Hooks = event-driven automation. Examples: pre-write hook (auto-format code before saving), post-write hook (auto-run tests after saving), pre-command hook (validate before executing dangerous commands), error hook (log errors automatically). Encode your team's workflow automation.",
      studyNote: "Hooks embody the 'Perpetual Incubation' prevention from Chapter 12: instead of manually triggering tests and validations, hooks automate them. This is how you build reliable workflows that run consistently."
    },

    // SECTION C: Extensibility and Teams
    {
      id: 21,
      question: "What is the 'Ralph Wiggum Loop' (Lesson 17) in Claude Code?",
      options: { A: "A debugging technique named after a character", B: "An autonomous iteration pattern where Claude Code self-corrects: run → observe outcome → identify issues → fix → repeat until criteria are met. Named for the 'I'm helping!' character who keeps trying.", C: "A loop for generating images", D: "An infinite loop that must be manually stopped" },
      correct: "B",
      explanation: "Ralph Wiggum Loop = autonomous iteration pattern. Claude Code runs a task, observes what happened, identifies gaps or failures, corrects them, and repeats — without human intervention — until success criteria are met. This is the OODA loop applied to persistent task completion.",
      studyNote: "This connects to Chapter 12's OODA Loop: Observe (run and see output), Orient (identify what's wrong), Decide (how to fix it), Act (implement fix). The Ralph Wiggum Loop is the OODA loop running autonomously until done."
    },
    {
      id: 22,
      question: "What is 'Boris Cherny's Creator Workflow' (Lesson 18)?",
      options: { A: "A workflow for creating digital art", B: "How Boris Cherny (Claude Code's creator) actually uses Claude Code: specific patterns for large-scale development, how he delegates tasks, how he maintains quality, and how he handles the balance between AI autonomy and human oversight.", C: "A financial workflow for creators", D: "Cherny's personal coding style guide" },
      correct: "B",
      explanation: "Lesson 18 reveals how the creator of Claude Code uses his own tool — the ultimate 'eating your own dog food' demonstration. This includes task delegation patterns, quality verification approaches, and the practical wisdom from building Claude Code with Claude Code.",
      studyNote: "Meta-insight: approximately 90% of Claude Code was built using Claude Code itself. Boris Cherny's workflow is therefore both the documentation AND the proof of concept. His patterns are battle-tested at the highest level."
    },
    {
      id: 23,
      question: "What are AGENT TEAMS (Lesson 20) and the three key commands for coordinating them?",
      options: { A: "Human teams that work with AI", B: "Multiple Claude Code instances coordinated together. Three commands: TeamCreate (spawn a team of parallel agents), TaskCreate (create tasks for agents to execute), SendMessage (coordinate between agents in the team).", C: "A Slack integration feature", D: "Agent teams are only for enterprise customers" },
      correct: "B",
      explanation: "Agent Teams = coordinating multiple Claude instances. Commands: TeamCreate (spawn team), TaskCreate (assign work to team members), SendMessage (inter-agent communication). This enables parallel development where multiple specialized agents work simultaneously on different aspects of a project.",
      studyNote: "Agent teams represent the evolution from single orchestrator (one Claude Code) to multi-agent architecture. This connects to Chapter 12's Agent Factory: multiple specialists working in parallel on complex problems."
    },
    {
      id: 24,
      question: "What are WORKTREES (Lesson 22) and why are they important for multi-agent workflows?",
      options: { A: "File system trees for organizing code", B: "Git worktrees allow parallel agent isolation — each agent works in its own separate git worktree (isolated branch workspace), enabling multiple agents to work simultaneously without interfering with each other's changes.", C: "A visualization tool for code structure", D: "Worktrees are a backup mechanism" },
      correct: "B",
      explanation: "Git worktrees = parallel agent isolation. Each Claude Code instance gets its own worktree (separate working directory, same git repo). Multiple agents can explore different solution approaches simultaneously without merge conflicts. Safe, independent workstreams.",
      studyNote: "Practical use: running 3 worktrees = 3 agents exploring 3 different implementation approaches simultaneously, then selecting the best result. Combines the exploration of the Incubator phase with parallel efficiency."
    },
    {
      id: 25,
      question: "What is 'Remote Control via Sessions' (Lesson 23) in Claude Code?",
      options: { A: "Controlling Claude Code from a remote server", B: "Using a secure relay to control local Claude Code from any device — you start a session, get a shareable link, and can then control your local Claude Code from your phone, tablet, or another computer.", C: "Running Claude Code on a cloud server", D: "Sharing Claude Code sessions with team members" },
      correct: "B",
      explanation: "Sessions without boundaries: Claude Code runs locally (with your codebase access), but you control it via a secure relay from any device. Start session on desktop, continue from phone. Your codebase stays local (security), but control is device-independent.",
      studyNote: "This extends the orchestrator role: you're not tied to your development machine. You can review and approve Claude Code's proposals from anywhere — maintaining human-in-the-loop control without requiring physical presence at your workstation."
    },

    // SECTION D: Claude Cowork
    {
      id: 26,
      question: "What are Cowork PLUGINS AND CONNECTORS (Lesson 29)?",
      options: { A: "Code libraries for adding features", B: "Pre-built integrations that connect Cowork to external services: Google Workspace (Docs, Sheets, Gmail), Notion, Slack, and more — enabling Cowork to work WITH your existing tools, not replace them.", C: "Visual design elements for the Cowork interface", D: "Plugins are only for enterprise Cowork users" },
      correct: "B",
      explanation: "Cowork Plugins/Connectors: pre-built integrations with Google Workspace (read/write Docs, Sheets, Gmail), Notion (access knowledge bases), Slack (read channels, post updates), and more. Cowork becomes the AI layer on top of your existing tool stack.",
      studyNote: "This connects to Chapter 12's MCP framework: Cowork plugins are MCP connections that give Cowork's AI access to your tools. The same principle — standards-based connectivity — applies to both Claude Code (MCP) and Cowork (plugins)."
    },
    {
      id: 27,
      question: "What are Cowork's BUILT-IN DOCUMENT SKILLS (Lesson 31)?",
      options: { A: "Skills for writing better documents", B: "Native capabilities for working with docx (Word), xlsx (Excel), pptx (PowerPoint), and pdf files — Cowork can read, analyze, create, and modify these file formats without plugins or extra setup.", C: "Templates for common documents", D: "Document storage and organization features" },
      correct: "B",
      explanation: "Cowork has built-in skills for: docx (Word documents — create, edit, analyze), xlsx (Excel spreadsheets — read data, perform calculations, create charts), pptx (PowerPoint presentations — create slides, extract content), pdf (read, extract, analyze). These are available to all Cowork users.",
      studyNote: "This is why Cowork targets knowledge workers: the documents knowledge workers work with daily (Word, Excel, PowerPoint, PDF) are natively supported. No setup required to start working with these formats."
    },
    {
      id: 28,
      question: "What is 'Claude in Chrome' (Lesson 28) and what does it enable?",
      options: { A: "Installing Claude Code in the Chrome browser", B: "A browser extension that gives Claude Code-style agentic capabilities within web browsers — Claude can see web pages, interact with web interfaces, fill forms, extract data, and automate browser-based workflows.", C: "A Chrome theme with Claude branding", D: "Claude for watching YouTube in Chrome" },
      correct: "B",
      explanation: "Claude in Chrome = browser agent. Claude can see and interact with web content: extract data from websites, fill forms, navigate multi-page workflows, automate browser-based tasks. The 'See' power (visual understanding) + 'Act' power (browser interaction) working together.",
      studyNote: "This is the 'Five Powers' from Chapter 12 made concrete: See (read web pages), Reason (understand content), Act (interact with browser). Claude in Chrome brings agentic capability to the web layer."
    },
    {
      id: 29,
      question: "What is the DECISION FRAMEWORK (Lesson 32) for choosing between Claude Code and Cowork?",
      options: { A: "Always use Claude Code — it's more powerful", B: "Use Claude Code for: developers, building software, coding tasks, CLI comfort. Use Cowork for: knowledge workers, document-heavy work, non-technical users, GUI preference. Same foundation — different interface for different users.", C: "Always use Cowork — it's easier", D: "The choice is random; both do the same things" },
      correct: "B",
      explanation: "Decision framework: Claude Code → developers building software (terminal comfort, coding tasks, technical workflows). Cowork → knowledge workers doing document/information work (GUI preference, Office files, non-coding tasks). Same Claude Agent SDK, same power, different interface.",
      studyNote: "Key insight: the right interface depends on your work, not the task's importance. A developer writing specs might use Claude Code; a business analyst reviewing documents might use Cowork. Both are equally capable."
    },
    {
      id: 30,
      question: "What does the SAFETY AND LIMITATIONS lesson (Lesson 30) establish about responsible AI use?",
      options: { A: "There are no limitations to Claude Code", B: "Key points: start with non-sensitive projects, review changes before accepting, Claude can make mistakes (validate output), some domains require human oversight (legal, medical, financial decisions), and future capabilities will expand boundaries.", C: "Never use AI for any important work", D: "Safety is not the user's responsibility" },
      correct: "B",
      explanation: "Safety framework: start small (non-sensitive projects), always review before accepting changes, validate Claude's work against specifications, recognize domains requiring human judgment (legal, medical decisions), and understand current limitations honestly.",
      studyNote: "This connects to Chapter 12's Red Flag Signals and Shadow Mode deployment. The safety principles from strategic deployment (Chapter 12) apply to daily Claude Code use (Chapter 14). Consistent responsible use."
    },

    // SECTION E: Strategy and Assessment
    {
      id: 31,
      question: "What are the 10 MBA-level frameworks in Lesson 35 (Business Strategy with AI)?",
      options: { A: "10 coding frameworks for AI development", B: "Porter's Five Forces (competitive analysis), Disruption analysis, Financial statement analysis, Leadership frameworks, and 6 others — all applied to business strategy using Claude and the StratArts plugin.", C: "10 marketing strategies for AI products", D: "10 legal frameworks for AI compliance" },
      correct: "B",
      explanation: "Lesson 35 applies 10 business frameworks: Porter's Five Forces (industry competition), Disruption analysis (spot market opportunities), Financial statement analysis (interpret data), Leadership frameworks, and more — all executed using Claude Code with the StratArts plugin for strategic business analysis.",
      studyNote: "This lesson bridges technical skills (using Claude Code) with business strategy (MBA frameworks). For GIAIC students building Digital FTEs: the same Claude Code you use for coding can be used for business strategy analysis."
    },
    {
      id: 32,
      question: "What is the 'Cross-Vendor Landscape' covered in Lesson 34?",
      options: { A: "A comparison of hardware vendors for AI", B: "How Claude Code concepts (CLAUDE.md, Skills, MCP, hooks, teams) map to equivalent features in OpenAI Codex CLI, Google Gemini CLI, and other tools — enabling skill transfer across platforms using AAIF open standards.", C: "A guide to using multiple vendors simultaneously", D: "Pricing comparison between AI services" },
      correct: "B",
      explanation: "Lesson 34 shows: CLAUDE.md ↔ AGENTS.md (OpenAI), Skills ↔ Skills (cross-platform via agentskills.io), MCP ↔ MCP (industry standard), Hooks ↔ equivalent patterns in other CLIs. Open standards (from Chapter 12's AAIF) enable concept portability across tools.",
      studyNote: "This validates Chapter 12's AAIF standards investment: learning Claude Code's concepts (CLAUDE.md, Skills, MCP, hooks) transfers directly to Gemini CLI and OpenAI Codex. The standards make your skills portable."
    },
    {
      id: 33,
      question: "What does 'From Skills to Business' (Lesson 33) describe?",
      options: { A: "Learning new business skills", B: "The path from SKILL.md files → Digital FTE products → recurring revenue. A Skill encoding domain expertise (compliance, legal, financial) can become a subscription product ($500-2000/month) sold to enterprises — the Digital FTE business model in practice.", C: "Using business metrics to improve skills", D: "Training employees to use AI skills" },
      correct: "B",
      explanation: "Lesson 33 connects to Chapter 12's Digital FTE business strategy: every SKILL.md you build is potential IP. A compliance skill → sells to hospitals for $1,500/month. A legal review skill → licenses to law firms. This is how Skills become the foundation of recurring revenue businesses.",
      studyNote: "The complete path: Learn Claude Code (Chapter 14) → Build Skills encoding your expertise → Skills become Digital FTE products (Chapter 12 business strategy) → Generate recurring revenue. This chapter is where technical skills meet business model."
    },

    // Applied questions covering key Chapter 14 concepts
    {
      id: 34,
      question: "What is the significance of Claude Code reaching $500M ARR 'almost entirely from word-of-mouth'?",
      options: { A: "It means Claude Code was poorly marketed", B: "Word-of-mouth growth signals genuine product-market fit — developers adopted it because it solved real problems, not because of marketing. This validates the 2025 inflection point: AI coding tools are genuinely useful, not hype.", C: "It indicates low marketing budget", D: "Word-of-mouth growth is unusual in software" },
      correct: "B",
      explanation: "Word-of-mouth to $500M ARR validates the product. Developers recommended it to each other because it genuinely improved their productivity. This is the strongest possible signal — users advocated for it without being paid to. This confirms Chapter 12's inflection point thesis.",
      studyNote: "Compare to Chapter 12's convergent validation framework: academic benchmarks (ICPC), surveys (Stack Overflow), startup adoption (YC), and financial decisions (acquisitions). Claude Code's word-of-mouth growth is another convergent signal."
    },
    {
      id: 35,
      question: "What does 'Filesystem Access as Universal Interface' mean for Claude Code's architecture?",
      options: { A: "Claude Code can only work with file systems", B: "Files are the universal medium for all work — code, documents, data, configuration. By giving Claude filesystem access, it can work with anything that exists as a file, making it a universal work assistant rather than a specialized tool.", C: "The filesystem must be a specific type", D: "Universal Interface means it works on all operating systems" },
      correct: "B",
      explanation: "Filesystem = universal work medium. Everything is a file: code (files), documents (files), data (files), configuration (files). By accessing the filesystem, Claude Code can work with ANY domain. This is why both developers (code files) AND knowledge workers (document files) can use it.",
      studyNote: "This explains both Claude Code and Cowork: same filesystem access paradigm, different file types they primarily work with. The filesystem is the bridge between the AI and all human work artifacts."
    },
    {
      id: 36,
      question: "How does the Practical Problem-Solving Exercises (Lesson 6, 27 exercises) build problem decomposition skills?",
      options: { A: "By memorizing problem-solving formulas", B: "Through hands-on practice: you write a problem statement → ask Claude Code to help decompose it → review Claude's decomposition → refine. 27 exercises across 8 modules build the Director mindset systematically.", C: "By studying theoretical problem-solving", D: "Exercises are optional enrichment only" },
      correct: "B",
      explanation: "27 exercises, 8 modules of hands-on practice: each exercise has you write a specification, work with Claude Code to decompose and solve it, then validate the solution. This builds the 'specification writing' and 'validation' skills from Chapter 12's new skill stack.",
      studyNote: "The exercises are the practical application of Chapter 12's orchestrator skills: Problem decomposition + specification writing + quality validation + prompting/direction. Theory from Chapter 12, practice in Chapter 14."
    },
    {
      id: 37,
      question: "What is the '5 pull requests per day' metric significant for?",
      options: { A: "It shows developers work too fast", B: "5 PRs/day (vs 1-2 typical) is a ~3-5x productivity multiplier — it validates the Chapter 12 claim that AI-orchestrated development saves 140→33 hours per release. Real productivity data, not theoretical projections.", C: "Pull requests are an outdated metric", D: "5 PRs/day is a government-mandated quota" },
      correct: "B",
      explanation: "The 5 PRs/day stat (vs 1-2 typical) validates Chapter 12's compounding effect calculation: AI-orchestrated development = 33 hours per release vs 140 hours traditional. Anthropic engineers experienced this directly. Real data from the team that built Claude Code.",
      studyNote: "This is the empirical validation of Chapter 12's theoretical calculations. When theory (33 vs 140 hours) matches practice (5 vs 1-2 PRs/day), you have high confidence in the methodology."
    },
    {
      id: 38,
      question: "What is the 'Scheduled Tasks' feature (/loop skill, Lesson 24) and what does it enable?",
      options: { A: "Running scheduled server maintenance", B: "/loop skill enables: recurring checks (run this analysis every hour), one-time reminders (remind me about this deadline), and cron-like lifecycle management. This moves Claude Code toward the Digital FTE threshold — autonomous 24/7 operation.", C: "Scheduling meetings and calendar events", D: "Loop is only for infinite loops in code" },
      correct: "B",
      explanation: "The /loop skill enables Claude Code to operate autonomously on schedules: 'Check for new GitHub issues every 30 minutes and summarize them.' This is the Autonomous Loop component from Chapter 12's Digital FTE definition — what separates a tool from a Digital FTE.",
      studyNote: "Chapter 12 Digital FTE definition: needs an Autonomous Loop (24/7 monitoring without 'Start' command). The /loop skill provides exactly this. With CLAUDE.md + Skills + MCP + /loop, you have a Digital FTE."
    },
    {
      id: 39,
      question: "What is the 'Teach Me Mode' referenced in Claude Code lessons and what does it do?",
      options: { A: "A mode where Claude Code teaches you coding", B: "An interactive learning mode where Claude Code explains its reasoning, teaches concepts while executing, and adapts to your learning pace — turning every coding session into a learning opportunity.", C: "Claude Code teaching other AI models", D: "A simplified mode for beginners only" },
      correct: "B",
      explanation: "Teach Me mode: Claude Code explains its reasoning as it works — why it chose this approach, what patterns it's using, how to think about the problem. Transforms Claude Code from a code generator into a coding mentor that teaches while doing.",
      studyNote: "The 'Ask' mode referenced in the lesson navigation allows questions about specific concepts. Teach Me + Ask modes make Chapter 14 lessons interactive — you're not just reading about Claude Code, you're using it while learning."
    },
    {
      id: 40,
      question: "What does Chapter 14's scope (35 lessons, 5 sections) reveal about the depth of Claude Code as a platform?",
      options: { A: "Claude Code is over-complicated for most users", B: "Claude Code is a complete platform ecosystem — not just a tool. It has installation paths, context files, skills, subagents, extensibility, teams, scheduling, safety, and business strategy layers. Mastering it is mastering a new development paradigm.", C: "35 lessons is a typical amount for any tool", D: "Most lessons are optional and can be skipped" },
      correct: "B",
      explanation: "35 lessons across 5 sections (Essentials, Skills/Subagents/MCP, Extensibility/Teams, Cowork, Strategy) reflects Claude Code as a complete platform. Each section adds a new layer of capability. This depth matches Chapter 12's Nine Pillars claim: complete adoption = decisive advantage.",
      studyNote: "The 35-lesson scope confirms Chapter 12's 'completeness advantage': partial adoption (learning basics only) = competent. Full adoption (all 35 lessons) = strategic asset. The depth is the moat."
    },

    // Cross-chapter synthesis questions
    {
      id: 41,
      question: "How does Claude Code's OODA loop differ from traditional debugging workflows?",
      options: { A: "The OODA loop is slower than traditional debugging", B: "Traditional: describe error → get suggestion → copy-paste → test → fail → repeat. Claude Code OODA: observe error → orient (read actual files, understand context) → decide fix → act (run command) → observe result → repeat autonomously.", C: "Traditional debugging uses the OODA loop too", D: "The OODA loop only works for simple bugs" },
      correct: "B",
      explanation: "Traditional debugging involves manual copy-paste and context loss. Claude Code's OODA loop: Claude reads the actual error, accesses the relevant files, implements a fix, runs tests to verify, and iterates — all without you having to manually transfer information between steps.",
      studyNote: "The OODA loop from Chapter 12 is implemented in Claude Code's actual operation. Understanding the theory (Chapter 12) explains the behavior (Chapter 14). The loop repeats until the problem is solved or Claude asks for guidance."
    },
    {
      id: 42,
      question: "What is the 'Practical Problem-Solving Exercises Module' focus in Lesson 6?",
      options: { A: "Memorizing Claude Code commands", B: "Building problem decomposition, specification writing, and quality verification skills through 27 hands-on exercises across 8 real-world modules — developing the Director mindset through practice.", C: "Learning 27 programming languages", D: "Solving math problems with AI" },
      correct: "B",
      explanation: "27 exercises across 8 modules focus on the NEW skill stack from Chapter 12: (1) problem decomposition and specification, (2) quality validation and judgment, (3) constraint analysis and tradeoffs, (4) prompting and direction. These are practiced through real coding scenarios.",
      studyNote: "The exercises build the Orchestrator skills, not the Typist skills. You're not practicing syntax — you're practicing how to clearly specify problems so Claude Code can solve them effectively."
    },
    {
      id: 43,
      question: "What does 'Agent Skills Exercises' (Lesson 10, 27 exercises) cover from anatomy to production?",
      options: { A: "Human anatomy exercises for developers", B: "27 exercises: skill anatomy (understanding SKILL.md format), writing effective personas, crafting diagnostic questions, defining principles, testing skills, refining through iteration, and capstone projects building production-ready skill suites.", C: "Exercises only for enterprise users", D: "27 exercises on a single skill type" },
      correct: "B",
      explanation: "From skill anatomy (understanding components) to production-ready skill suites (complete domain expertise packages): the 27 exercises build competency layer by layer. Capstone projects = complete, deployable skills representing real domain expertise.",
      studyNote: "These exercises are the direct path to Chapter 12's Digital FTE business model: complete skill suite = potential product. The capstone projects from Lesson 10 are real IP that can be licensed or sold."
    },
    {
      id: 44,
      question: "How does Chapter 14's content connect to the exam (65 questions, 95 minutes on Sunday)?",
      options: { A: "Chapter 14 is not covered in the exam", B: "Chapter 14 covers practical implementation of concepts from Chapters 12 and 13 — exam questions test both theoretical understanding (Ch12) and practical application (Ch14). Understanding Claude Code's operation validates your comprehension of Agent Factory concepts.", C: "Only memorizing lesson numbers matters", D: "Chapter 14 is only 5% of exam content" },
      correct: "B",
      explanation: "The exam (GAF1, 65 questions) covers Part 1: General Agents Foundations — Chapters 12, 13, and 14. Chapter 14 questions test: Claude Code's architecture and history, CLAUDE.md purpose and structure, Skills and MCP, team coordination, and the business strategy layer.",
      studyNote: "Study strategy: Chapter 12 = foundational concepts and strategy, Chapter 13 = Markdown as specification language, Chapter 14 = practical implementation with Claude Code. All three build on each other progressively."
    },
    {
      id: 45,
      question: "What is the difference between CLAUDE.md (Chapter 14) and AGENTS.md (Chapter 12)?",
      options: { A: "They are identical files with different names", B: "CLAUDE.md is Claude Code-specific (loaded automatically by Claude Code CLI, project-specific). AGENTS.md is the industry open standard (works with any compliant agent — Claude Code, Cursor, Gemini CLI, Copilot, etc.).", C: "AGENTS.md is more powerful than CLAUDE.md", D: "Only one of them should be used in any project" },
      correct: "B",
      explanation: "CLAUDE.md: Claude Code-specific file (loaded automatically by Claude Code when you run it in a project). AGENTS.md: Open standard from OpenAI, adopted by all major coding agents. For maximum compatibility, use AGENTS.md. For Claude Code-specific features, use CLAUDE.md.",
      studyNote: "Best practice: create both AGENTS.md (for cross-agent compatibility) and CLAUDE.md (for Claude Code-specific configuration). AGENTS.md serves all agents; CLAUDE.md provides Claude Code-specific instructions."
    },
    {
      id: 46,
      question: "What is the 'Product Overhang' applied to your own domain expertise?",
      options: { A: "Over-supplying domain knowledge", B: "Your domain expertise contains latent value waiting for the right AI interface to unlock. 15 years of healthcare compliance experience = a potential compliance Digital FTE. The expertise existed; the Skill encoding unlocks it.", C: "Having too many products in your domain", D: "Product overhang only applies to software companies" },
      correct: "B",
      explanation: "Applying Boris Cherny's insight: just as Claude's reasoning capability existed before filesystem access unlocked it, your domain expertise contains untapped value waiting for AI Skills to unlock it. The capability (your knowledge) exists; Claude Code + Skills is the product that unlocks it.",
      studyNote: "This is Chapter 12's Marcus story made concrete in Chapter 14: Marcus's healthcare compliance expertise existed. The SKILL.md encoding (Chapter 14) turned it into a scalable product (Chapter 12 business model). You ARE Marcus."
    },
    {
      id: 47,
      question: "What safety practice does Chapter 14 emphasize for every Claude Code session?",
      options: { A: "Never use Claude Code for important work", B: "Start with non-sensitive projects, always REVIEW CHANGES before accepting them, validate output against your specifications. The permission loop exists for a reason — use it to maintain human oversight.", C: "Auto-accept all Claude Code suggestions", D: "Only use Claude Code on cloud servers" },
      correct: "B",
      explanation: "Safety practice: start non-sensitive, review before accepting, validate against specs. The permission loop (Claude proposes → you review → you approve) is the key mechanism. Don't auto-accept without review — maintain the Director role's 'Review the Work' step.",
      studyNote: "This safety practice is Chapter 12's Director role in action: the fourth responsibility is 'Review the Work.' Claude Code's permission loop is the technical implementation of that responsibility."
    },
    {
      id: 48,
      question: "What makes Claude Code different from other AI coding tools that read codebases (like Cursor in Gen 3)?",
      options: { A: "Claude Code uses a different programming language", B: "Cursor (Gen 3) reads codebases but requires human to trigger every step. Claude Code (Gen 4) handles multi-step tasks autonomously — writing code, running tests, fixing errors, submitting PRs — without requiring human initiation at each step.", C: "Claude Code is cheaper than Cursor", D: "Claude Code can only be used on Mac" },
      correct: "B",
      explanation: "Generation distinction: Gen 3 (Cursor) = intelligent context + human-triggered execution. Gen 4 (Claude Code) = intelligent context + autonomous multi-step execution. The jump from 'human must trigger each step' to 'agent completes multi-step tasks independently' is the generational leap.",
      studyNote: "From Chapter 12's Five Generations table: Gen 3 bottleneck = 'requires human to trigger every step.' Gen 4 bottleneck = 'human review speed.' Claude Code shifts the bottleneck from execution (AI) to judgment (human)."
    },
    {
      id: 49,
      question: "How do Agent Teams (Lesson 20) implement the concept of 'Custom Agents as products' from Chapter 12?",
      options: { A: "Agent teams are unrelated to custom agents", B: "Agent Teams = multiple specialized agents coordinated for complex work. This IS the multi-agent architecture from Chapter 12: specialist agents (built or configured for specific roles) coordinated by an orchestrator (you + Claude Code).", C: "Agent teams only apply to large enterprises", D: "Custom agents and agent teams are identical" },
      correct: "B",
      explanation: "Agent Teams in Claude Code = the Agent Factory's multi-agent architecture made operational. TeamCreate spawns specialists. TaskCreate assigns work. SendMessage coordinates. This is the transition from 'using a General Agent' to 'orchestrating multiple specialized agents' — the advanced Agent Factory model.",
      studyNote: "The progression in Chapter 14: single Claude Code instance (General Agent) → Agent Teams (multiple coordinated agents) → Custom Agents built with SDKs (Chapter 12, Parts 5-7). Chapter 14 is the middle step."
    },
    {
      id: 50,
      question: "What is the relationship between Chapter 14's 36 lessons and the exam's 65-question format?",
      options: { A: "All 36 lessons are equally tested", B: "The exam tests understanding across all 36 lessons but emphasizes foundational concepts (origin story, CLAUDE.md, Skills, MCP), practical application (how to use Claude Code effectively), and strategic thinking (Digital FTE business model from Lessons 33-35).", C: "Only the first 10 lessons are on the exam", D: "The exam doesn't cover Chapter 14" },
      correct: "B",
      explanation: "The exam (GAF1, Part 1: General Agents Foundations) tests: core concepts and history (Lessons 1-4), context and customization (Lessons 5-7), skills and MCP (Lessons 8-13), extensibility (Lessons 14-17), teams (Lessons 20-22), Cowork (Lessons 25-31), and strategy (Lessons 32-35).",
      studyNote: "Focus areas for the exam: (1) Claude Code's origin and paradigm shift, (2) CLAUDE.md structure and purpose, (3) Skills anatomy (Persona + Questions + Principles), (4) MCP integration, (5) Agent Teams, (6) Cowork vs Claude Code decision framework."
    },

    // Continuing with additional important concepts
    {
      id: 51,
      question: "What is 'context engineering' in Claude Code and how does it differ from prompt engineering?",
      options: { A: "They are the same thing", B: "Prompt engineering = crafting individual prompts. Context engineering = strategically managing what information is in the context window (CLAUDE.md, selective file inclusion, session management) to maximize AI output quality across entire workflows.", C: "Context engineering is only for large teams", D: "Context engineering is automatic and requires no thought" },
      correct: "B",
      explanation: "Context engineering (Chapter 15, referenced in Chapter 14): deciding what persistent context (CLAUDE.md), what files to include, when to start fresh sessions. This is the practical implementation of Chapter 12's 'context is limited, not infinite' constraint — engineering around it strategically.",
      studyNote: "Chapter 14 introduces CLAUDE.md as the primary context engineering tool. Chapter 15 (Effective Context Engineering) goes deeper. Understanding both is essential for efficient Claude Code use at scale."
    },
    {
      id: 52,
      question: "What does 'approximately 90% of Claude Code was written by Claude Code' tell us about AI capability in 2025-2026?",
      options: { A: "AI will replace all programmers immediately", B: "Complex, production-quality software can be built primarily through AI-generated code — validating the Chapter 12 claim of AI reaching 'production quality' and the 49% GDPval win rate as genuine capability benchmarks.", C: "Only Anthropic can use AI to write code", D: "AI can write code but it's always buggy" },
      correct: "B",
      explanation: "90% AI-generated Claude Code validates Chapter 12's inflection point: AI coding has reached production quality. The tool used to build professional software, at $1B ARR, was itself primarily built by AI. This is the empirical proof of capability claims.",
      studyNote: "Cross-reference: Chapter 12 cited GDPval (49% win rate vs humans), ICPC (perfect score), 84% developer adoption. Claude Code's 90% self-written status adds another convergent validation data point."
    },
    {
      id: 53,
      question: "How does the /compact command in Claude Code address the LLM context limit constraint?",
      options: { A: "It compresses files to save disk space", B: "/compact compresses the conversation history to free up context window space — when a session gets long, /compact summarizes earlier exchanges, preserving key context while reducing token usage. This manages the 'limited context' constraint.", C: "/compact is a code minification tool", D: "Context limits don't apply to Claude Code" },
      correct: "B",
      explanation: "/compact is a direct response to Chapter 12's limited context constraint. When conversation history grows large, /compact intelligently summarizes earlier exchanges, keeping essential context while reducing token usage — extending effective session length.",
      studyNote: "Chapter 12 said: 'Conversation management becomes strategy.' The /compact command is one implementation of that strategy in Claude Code. Other strategies: starting fresh sessions for new topics, using CLAUDE.md instead of repeating context."
    },
    {
      id: 54,
      question: "What is the 'Agent Skills Exercises Capstone Project' and why is it significant?",
      options: { A: "A theoretical final exam", B: "A production-ready skill suite built during the exercises — this is real IP. A complete domain expertise package (e.g., financial analysis skill suite) that can be licensed or sold. The capstone converts learning into a potential business asset.", C: "A certification exam for skills", D: "The capstone is optional extra credit" },
      correct: "B",
      explanation: "The capstone project = real deliverable with real value. Building a complete skill suite during Chapter 14 exercises creates actual IP — not a tutorial exercise. This aligns with Lesson 33 (From Skills to Business): the capstone IS the first version of your Digital FTE product.",
      studyNote: "This is why Chapter 14 is strategically important: the exercises aren't just learning — they're building. The capstone skill suite from Lesson 10 exercises is the foundation of your future Digital FTE business."
    },
    {
      id: 55,
      question: "What does 'Plugins for Claude Code' (Lesson 16) enable beyond built-in capabilities?",
      options: { A: "Visual themes for the Claude Code interface", B: "Third-party integrations that extend Claude Code's capabilities — analytics plugins, specialized domain tools, workflow connectors, and more. The plugin ecosystem extends Claude Code beyond its built-in capabilities.", C: "Plugins are security vulnerabilities to avoid", D: "Plugins are only for premium subscribers" },
      correct: "B",
      explanation: "Plugin ecosystem: just like VS Code extensions, Claude Code plugins extend capabilities. The StratArts plugin (Lesson 35) enables MBA-level business analysis. Other plugins enable domain-specific workflows, specialized tools, and integrations not built into core Claude Code.",
      studyNote: "The plugin architecture reflects Chapter 12's modular stack: core capabilities + extensible plugins = composable system. This is the same architecture as MCP (core protocol + extensible servers)."
    },
    {
      id: 56,
      question: "What is the significance of 'both Claude Code AND Cowork' being powered by the Claude Agent SDK?",
      options: { A: "It means both tools are identical", B: "Same foundation = skills, reasoning, and agentic capabilities work the same way in both tools. A skill built for Claude Code works in Cowork. MCP connections work in both. One learning investment = two interface options.", C: "The SDK is only for advanced developers", D: "The SDK limits what both tools can do" },
      correct: "B",
      explanation: "Shared Claude Agent SDK means: one set of concepts (CLAUDE.md, Skills, MCP) applies to both tools. Learn Claude Code skills — they work in Cowork. Write SKILL.md files — they load in both. The shared foundation multiplies the value of your learning investment.",
      studyNote: "This connects to Chapter 12's AAIF standards: shared standards create portability. The Claude Agent SDK is Anthropic's internal standard that makes Claude Code and Cowork use the same architecture."
    },
    {
      id: 57,
      question: "What is the 'Agent Teams Exercises' scope (Lesson 21, 10 exercises)?",
      options: { A: "10 exercises on using AI with human teams", B: "10 hands-on exercises: team creation (TeamCreate), task coordination (TaskCreate), quality hooks (automated validation), and multi-agent workflow design — building competency in orchestrating multiple Claude Code instances.", C: "Exercises on 10 different types of teams", D: "Only for large enterprise teams" },
      correct: "B",
      explanation: "10 exercises across: team creation (how to spawn and configure agent teams), task coordination (assigning and managing tasks across agents), quality hooks (automated validation for team outputs), and complete multi-agent workflow design. Building the orchestrator skill for agent teams.",
      studyNote: "Agent Teams exercises bridge Chapter 14 (practical) with Chapter 12 (strategic): you're building the multi-agent architecture described in Chapter 12's Agent Factory paradigm, now with hands-on practice in Chapter 14."
    },
    {
      id: 58,
      question: "How does Claude Code handle GIT INTEGRATION to maintain safety?",
      options: { A: "Claude Code ignores git entirely", B: "All file changes go through Git (reviewable diffs before execution). You see exactly what Claude Code wants to change, can review the diff, accept or reject. Changes are reversible through git history.", C: "Claude Code auto-commits all changes without review", D: "Git integration requires additional setup" },
      correct: "B",
      explanation: "Git integration = safety mechanism. Every change Claude Code wants to make shows as a reviewable diff. You see exactly what's changing, can approve or reject. If something goes wrong, git history allows rollback. This maintains human oversight while enabling autonomous execution.",
      studyNote: "This is the 'Director role's Review the Work' responsibility implemented technically: the git diff IS your review mechanism. Claude Code's transparency (every action visible + reviewable) is what makes agentic AI safe."
    },
    {
      id: 59,
      question: "What is the practical takeaway of 'Cowork Practical Workflows' (Lesson 27)?",
      options: { A: "Workflows only applicable to corporate environments", B: "Real-world document and information workflows: research synthesis (gather → analyze → synthesize), document creation (spec → draft → refine), data analysis (import → analyze → report), project coordination (gather info → plan → execute).", C: "Lesson 27 is too advanced for most users", D: "Workflows are only for teams, not individuals" },
      correct: "B",
      explanation: "Cowork practical workflows for knowledge workers: research synthesis workflows, document creation pipelines, data analysis processes, and project coordination patterns. These are the knowledge worker equivalent of developer coding workflows in Claude Code.",
      studyNote: "The parallel: Claude Code practical workflows (Lesson 6, 27 exercises) for developers. Cowork practical workflows (Lesson 27) for knowledge workers. Same agentic capability, applied to different work domains."
    },
    {
      id: 60,
      question: "What does it mean that Chapter 14 'introduces you to Claude's General Agents' but Parts 5-7 cover Custom Agents?",
      options: { A: "Chapter 14 is incomplete — it needs Parts 5-7 to be useful", B: "Chapter 14 is the General Agent (Incubator) stage — you learn to use Claude Code to explore, prototype, and build. Parts 5-7 are the Custom Agent (Specialist) stage — you build Custom Agents with SDKs using what you learned in the Incubator.", C: "Parts 5-7 are more advanced but separate from Chapter 14", D: "Custom Agents make General Agents obsolete" },
      correct: "B",
      explanation: "The Agent Maturity Model in action across the book: Chapter 14 = Incubator stage (General Agent exploration with Claude Code). Parts 5-7 = Specialist stage (Custom Agent building with SDKs). General Agent (Chapter 14) gives birth to Custom Agents (Parts 5-7).",
      studyNote: "This is the Agent Factory paradigm playing out across the entire textbook structure. Chapter 12 described the theory. Chapter 14 implements the Incubator stage. Later chapters implement the Specialist stage."
    },

    // Final 40 questions with comprehensive coverage
    {
      id: 61,
      question: "What is the 'Cowork Getting Started' lesson (Lesson 26) about?",
      options: { A: "Installing Cowork from scratch", B: "First Cowork session setup: configuring desktop preferences, loading your first document, establishing a Cowork-compatible workflow, and understanding how Cowork's GUI maps to Claude Code's CLI concepts.", C: "Advanced Cowork features for power users", D: "Getting Cowork approved by IT departments" },
      correct: "B",
      explanation: "Lesson 26 covers: setting up Cowork desktop environment, first document analysis session, configuring preferences (equivalent to CLAUDE.md for Cowork), and understanding how Skills and MCP work in the GUI context. The Cowork on-boarding experience.",
      studyNote: "The progression: Lesson 25 (terminal → desktop transition), Lesson 26 (getting started), Lesson 27 (practical workflows). Three lessons to get from zero to productive with Cowork."
    },
    {
      id: 62,
      question: "Why does Claude Code work through the TERMINAL rather than being embedded in a GUI like VS Code's Copilot?",
      options: { A: "The terminal is cheaper to develop for", B: "Terminal = maximum power and access. The terminal is where developers actually control systems — running tests, git operations, file manipulation, process management. Agentic AI needs this full control to complete complex multi-step tasks independently.", C: "GUI interfaces are not allowed for AI tools", D: "The terminal was the only option available" },
      correct: "B",
      explanation: "Terminal gives agentic AI the same access developers have: running commands, managing files, controlling processes, interacting with git. A GUI plugin like Copilot has limited action scope. The terminal has unlimited action scope — exactly what autonomous multi-step task completion requires.",
      studyNote: "This explains why Claude Code is CLI-first (Pillar 1 in Chapter 12's Nine Pillars — AI CLI & Coding Agents). The terminal is the interface that enables the full agentic capability. GUI tools like Cursor are complementary but less autonomous."
    },
    {
      id: 63,
      question: "What is the 'Section E: Strategy and Assessment' section of Chapter 14 focused on?",
      options: { A: "Military strategy and performance assessment", B: "The business and strategic aspects of Claude Code: how it maps to competitor tools (cross-vendor), how to apply it to business analysis (MBA frameworks), and how to build a Digital FTE business (Skills → products → revenue).", C: "Technical performance optimization", D: "Security assessment and threat modeling" },
      correct: "B",
      explanation: "Section E = strategic layer: Lesson 32 (Code vs Cowork decision), Lesson 33 (Skills → business), Lesson 34 (cross-vendor landscape), Lesson 35 (MBA frameworks with Claude), Lesson 36 (Chapter Quiz). This bridges technical proficiency with business application.",
      studyNote: "Section E makes Chapter 14 complete: you learn the tool (Sections A-D), then learn how to use it strategically (Section E). The exam includes strategy questions — Section E is not optional."
    },
    {
      id: 64,
      question: "What does 'Cowork Fundamentals' (Lesson 25, Section D) cover as the 'From Terminal to Desktop' lesson?",
      options: { A: "Moving your computer to a new desk", B: "The conceptual and practical transition from Claude Code's terminal interface to Cowork's desktop GUI: same underlying capabilities, different interaction model. Maps terminal concepts (CLAUDE.md, Skills) to Cowork equivalents.", C: "Desktop computer specifications for running Cowork", D: "History of desktop computing" },
      correct: "B",
      explanation: "Lesson 25 bridges Claude Code and Cowork: explains how CLAUDE.md concepts map to Cowork configuration, how Skills work in GUI context, and how Cowork's desktop interface enables the same agentic capabilities through a different interaction model.",
      studyNote: "The bridge lesson: if you understand Claude Code (terminal), Lesson 25 shows you how to transfer that understanding to Cowork (desktop). Same agent, same capabilities, different interface."
    },
    {
      id: 65,
      question: "What is unique about how Claude Code handles ERRORS differently from passive AI assistants?",
      options: { A: "Claude Code ignores errors", B: "Claude Code doesn't just suggest error fixes — it SEES the actual error, reads relevant files to understand root cause, implements a fix, RUNS the code again to verify the fix worked, and iterates until resolved. Active debugging vs passive suggestion.", C: "Claude Code automatically reports errors to Anthropic", D: "Claude Code prevents all errors from occurring" },
      correct: "B",
      explanation: "Passive AI: you copy the error, AI suggests a fix, you try it, fail, repeat. Claude Code: runs the code, sees the actual error message, reads the relevant file to understand context, implements a targeted fix, runs again to verify, iterates. The OODA loop for debugging.",
      studyNote: "This is the concrete implementation of Gen 4 vs Gen 3 distinction: Claude Code (Gen 4) can complete a debugging cycle autonomously. Cursor (Gen 3) would require human to trigger each step of that cycle."
    },
    {
      id: 66,
      question: "What is the 'Extensibility and Teams' section (Section C) of Chapter 14 focused on?",
      options: { A: "Extending the Claude Code subscription", B: "Configuration mastery (settings hierarchy, Lesson 14), event-driven automation (hooks, Lesson 15), plugins (Lesson 16), autonomous iteration (Ralph Wiggum Loop, Lesson 17), creator workflow (Lesson 18), and agent team coordination (Lessons 20-23).", C: "Working in large corporate teams", D: "Extending the context window size" },
      correct: "B",
      explanation: "Section C builds from individual use to team orchestration: settings hierarchy (configuration), hooks (automation), plugins (extensibility), Ralph Wiggum Loop (autonomous iteration), Boris Cherny's workflow (best practices), then agent teams (multi-Claude coordination) and worktrees (parallel isolation).",
      studyNote: "Section C is the advanced layer: once you know how to use Claude Code (Sections A-B), Section C teaches how to AUTOMATE and SCALE it through hooks, loops, and agent teams."
    },
    {
      id: 67,
      question: "How does 'free backends via OpenRouter' expand access to Claude Code for GIAIC students?",
      options: { A: "OpenRouter is illegal to use", B: "OpenRouter routes requests to multiple AI models (including free tiers of various models) — enabling Claude Code's agentic interface and workflow WITHOUT requiring a paid Anthropic subscription. Free path to AI-native development.", C: "OpenRouter only works with Claude", D: "OpenRouter reduces Claude Code's capabilities" },
      correct: "B",
      explanation: "OpenRouter = a gateway to multiple AI models with free/low-cost tiers. Connect Claude Code to OpenRouter → route requests to free model tiers → get Claude Code's agentic interface (filesystem access, skills, CLAUDE.md) without paying Anthropic subscription fees.",
      studyNote: "For GIAIC students: the free backend path (OpenRouter, Google Gemini free tier, DeepSeek) makes Claude Code accessible without cost barriers. The agentic workflow works regardless of which underlying model you use."
    },
    {
      id: 68,
      question: "What is the significance of Claude Code being maintained by the team who BUILD it?",
      options: { A: "It ensures the tool is never updated", B: "The team that built Claude Code dogfoods it daily — they use Claude Code to build Claude Code. This means: rapidly discovered UX issues (they experience them), quick fixes (high motivation), features prioritized by actual use (not speculation).", C: "It creates a conflict of interest", D: "Builders should not use their own tools" },
      correct: "B",
      explanation: "Boris Cherny's team uses Claude Code to build Claude Code — the ultimate dogfooding. This creates a tight feedback loop: real users (the team) discovering real issues and fixing them in real-time. The tool's quality is validated by the fact that its builders trust it for their own most critical work.",
      studyNote: "This connects to Boris Cherny's Creator Workflow (Lesson 18): watching how the creator uses the tool reveals best practices shaped by real experience. His patterns are proven in the most demanding possible context."
    },
    {
      id: 69,
      question: "What does 'Skills and Subagents' section (Section B) of Chapter 14 teach?",
      options: { A: "Human social skills for working with AI", B: "How to create and use Agent Skills (SKILL.md), the Persona+Questions+Principles prompt pattern, subagent recognition and orchestration, MCP integration, token optimization by compiling MCP to Skills, settings hierarchy, and event-driven hooks.", C: "Programming subagents from scratch", D: "Section B is only theoretical" },
      correct: "B",
      explanation: "Section B = the power layer. After basics (Section A), you learn to EXTEND Claude Code with Skills (encoded expertise), MCP (external connections), and automated workflows (hooks). This is where Claude Code becomes a platform, not just a tool.",
      studyNote: "Section B implements Chapter 12's AAIF standards in practice: MCP for connectivity (Lesson 12), Skills for expertise (Lessons 8-10), settings for configuration (Lesson 14). Theory meets implementation."
    },
    {
      id: 70,
      question: "How does Claude Code's architecture support the 'Incubator → Specialist' progression from Chapter 12?",
      options: { A: "Claude Code only supports the Specialist stage", B: "Claude Code IS the Incubator: you use it to explore requirements, prototype solutions, discover patterns, crystallize specifications. The Custom Agents built in later chapters (Parts 5-7) are the Specialists that emerge from what you built and learned with Claude Code.", C: "Claude Code and Custom Agents are unrelated", D: "The progression requires different tools for each stage" },
      correct: "B",
      explanation: "Agent Factory using Claude Code: Use Claude Code to explore → discover what a customer support agent should do → crystallize requirements → build Custom Agent (Parts 5-7) using what Claude Code helped you discover. Claude Code = Incubator. Custom Agents = Specialists.",
      studyNote: "The textbook structure mirrors the Agent Maturity Model: Chapter 14 (Claude Code = Incubator), Parts 5-7 (Custom Agents with SDKs = Specialists). Understanding this architecture is understanding the whole book's structure."
    },
    {
      id: 71,
      question: "What is the 'Hello Claude: Your First Conversation' lesson about beyond basic setup?",
      options: { A: "Just starting the application", B: "Mastering the CLI interface: slash commands, the permission loop workflow (propose → review → approve), safe usage patterns, and developing comfort with Claude Code's interaction model before tackling real projects.", C: "Claude introducing itself", D: "A guided tour of Claude Code features" },
      correct: "B",
      explanation: "Hello Claude (Lesson 4) = building correct mental models for Claude Code interaction. Not just launching it — understanding the permission loop, when to say yes/no, how to direct effectively, and developing the Director mindset through initial practice.",
      studyNote: "The permission loop mental model from Hello Claude applies throughout all of Claude Code: Claude proposes, you review, you approve. This mindset prevents both over-trust (auto-accepting everything) and under-trust (rejecting every proposal)."
    },
    {
      id: 72,
      question: "Why does Chapter 14 describe Claude Code as a 'collaborative THINKING partner' rather than just a coding tool?",
      options: { A: "Marketing language only", B: "Claude Code reasons through problems, explains its thinking, asks clarifying questions, and adapts based on feedback — it's collaborative because both parties contribute: you provide intent and judgment, Claude provides implementation and iteration.", C: "Thinking requires advanced AI models", D: "Collaborative implies Claude Code has opinions" },
      correct: "B",
      explanation: "Thinking partner because: Claude reasons about your problem (not just executes), explains its approach, identifies issues you didn't mention, and adapts based on your feedback. The collaboration is: you provide problem clarity and judgment; Claude provides implementation speed and iteration.",
      studyNote: "Chapter 12's Judgment Layer applied: you provide the judgment (what to build, constraints, evaluation), Claude provides execution. Two different capabilities working together = more than either alone."
    },
    {
      id: 73,
      question: "What is the 'StratArts' plugin mentioned in Lesson 35 and what does it enable?",
      options: { A: "A graphic design plugin for Claude Code", B: "A business strategy plugin that provides Claude Code with MBA-level analytical frameworks — Porter's Five Forces templates, disruption analysis patterns, financial statement analysis tools — enabling strategic business analysis alongside technical work.", C: "An art generation plugin", D: "StratArts is for stock market analysis only" },
      correct: "B",
      explanation: "StratArts plugin: brings strategic business analysis tools into Claude Code. With StratArts, you can run Porter's Five Forces on a market, analyze competitive disruption, interpret financial statements — all within the same Claude Code workflow where you build the technical solution.",
      studyNote: "This connects to Chapter 12's 'Full-Stack Builder' and M-Shaped developer concepts: one developer handling both technical implementation AND strategic business analysis. Claude Code + StratArts makes this possible."
    },
    {
      id: 74,
      question: "How do Claude Code's REMOTE SESSION capabilities (Lesson 23) support the GIAIC development workflow?",
      options: { A: "Remote sessions are only for enterprise", B: "You can start a Claude Code session in your development environment, get a secure relay link, and continue directing the session from your phone or another device — useful when you're away from your main development machine but want to maintain project continuity.", C: "Remote sessions replace local development entirely", D: "Remote sessions are experimental and unreliable" },
      correct: "B",
      explanation: "Remote sessions enable: start session with your codebase on desktop → continue from phone when commuting → review Claude's work during class → approve changes from anywhere. Your development work doesn't stop when you leave your desk.",
      studyNote: "For GIAIC students balancing coursework and development projects: remote sessions mean you can maintain momentum on your projects even when not at your development machine. The Director role is location-independent."
    },
    {
      id: 75,
      question: "What is the key learning outcome of Chapter 14's 'Agent Skills Exercises' (27 exercises, Lesson 10)?",
      options: { A: "Memorizing the SKILL.md format", B: "Building COMPLETE, DEPLOYABLE Skills that encode your domain expertise — from anatomy understanding through production-ready skill suites. The capstone = real IP ready to be licensed as a Digital FTE product.", C: "Learning to read other people's skills", D: "Understanding skills theoretically without practice" },
      correct: "B",
      explanation: "Learning outcome: from understanding skill components (anatomy) to building complete, deployable skill suites (production). The capstone project = actual IP. Not just learning — creating. This bridges Chapter 14 technical content with Chapter 12 business model.",
      studyNote: "The 27 exercises are a skill production pipeline: skill anatomy → persona writing → diagnostic questions → principles → testing → iteration → production suite → capstone. Each exercise builds on the previous."
    },
    {
      id: 76,
      question: "What distinguishes Claude Code's approach to TESTING from traditional manual testing workflows?",
      options: { A: "Claude Code never tests code", B: "Claude Code writes tests, runs them, sees failures, interprets failure messages, makes fixes, re-runs tests, and repeats — the full TDD cycle executed autonomously. Test → fail → fix → pass is handled by Claude Code without human involvement at each step.", C: "Testing requires a separate testing tool", D: "Claude Code only writes tests, not run them" },
      correct: "B",
      explanation: "TDD with Claude Code: you write test specifications (what should pass), Claude Code implements code to pass those tests, runs the tests, sees failures, fixes the code, re-runs until all pass. The human specifies success criteria; Claude Code executes the iterative loop.",
      studyNote: "This connects to Chapter 12's Pillar 6 (Test-Driven Development) in the Nine Pillars. TDD + Claude Code = AI generates probabilistic code, tests validate deterministic requirements. The combination is more powerful than either alone."
    },
    {
      id: 77,
      question: "What is the GIAIC student's most practical path from Chapter 14 to earning revenue?",
      options: { A: "Immediately start selling AI services without learning", B: "Learn Claude Code (Chapter 14 Sections A-B) → Build skills encoding your domain expertise (Lesson 8-10) → Create a complete skill suite (capstone) → Position as a Digital FTE product (Chapter 12 Lesson 6) → Sell subscription ($500-2000/month)", C: "Wait until all chapters are complete", D: "Revenue is only possible for large teams" },
      correct: "B",
      explanation: "Practical path: Chapter 14 technical skills (how to build) + Chapter 12 business strategy (how to sell) = complete Digital FTE business. The skills you build in Lesson 10's capstone ARE the product. The business model from Chapter 12 IS the go-to-market strategy.",
      studyNote: "This is the complete Agent Factory vision made actionable for individual GIAIC students: your expertise + Claude Code skills + Chapter 12 business strategy = a viable Digital FTE business. Each chapter is a piece of the same puzzle."
    },
    {
      id: 78,
      question: "How does Chapter 14's 50-question Chapter Quiz (Lesson 36) serve as a learning tool?",
      options: { A: "It's just a graded assessment with no learning value", B: "The quiz identifies knowledge gaps across all 35 lessons — where you answer incorrectly reveals which concepts need reinforcement. Interactive assessment = learning, not just testing.", C: "The quiz is optional for advanced students", D: "50 questions takes too long to be useful" },
      correct: "B",
      explanation: "Interactive 50-question quiz covering all chapter concepts: wrong answers reveal gaps. This mirrors the AIDD approach — test your own understanding the same way you test AI outputs. The quiz IS practice for the Sunday exam (GAF1, 65 questions).",
      studyNote: "The Chapter 14 quiz is practice for your Sunday exam. 50 questions × 3 chapters ≈ 150 total practice questions. The actual exam has 65 questions. Practice quiz → identify gaps → revisit lessons → retake → exam readiness."
    },
    {
      id: 79,
      question: "What is 'Free Claude Code Setup' (Lesson 3) and why is it important for accessibility?",
      options: { A: "A free trial of Claude Code Pro", B: "Alternative installation paths using free AI backends (OpenRouter, Gemini free tier, DeepSeek) that let you use Claude Code's full agentic interface without an Anthropic subscription. Democratizes access to AI-native development.", C: "A simplified version of Claude Code with fewer features", D: "Setting up Claude Code requires no configuration" },
      correct: "B",
      explanation: "Lesson 3 provides the free path: connect Claude Code to OpenRouter (routes to multiple free-tier models), Google Gemini API (free tier), or DeepSeek. Full agentic capabilities at zero cost. Makes AI-native development accessible regardless of financial situation.",
      studyNote: "For GIAIC students: the free backends make Chapter 14 fully accessible. You can complete all 35 lessons and 27 exercises without a paid subscription. The tool works — the model may differ but the workflow is identical."
    },
    {
      id: 80,
      question: "How does Chapter 14's scope (Claude Code + Cowork) complete the Chapter 12 vision of 'AI employees for everyone'?",
      options: { A: "Chapter 14 is unrelated to this vision", B: "Claude Code = AI employee for developers. Cowork = AI employee for everyone else. Together, they fulfill Chapter 12's vision: every knowledge worker and developer has access to an AI system that works like a Digital FTE on their behalf.", C: "The vision requires more advanced AI than currently available", D: "Chapter 12's vision is only about enterprises" },
      correct: "B",
      explanation: "Chapter 12 described the Digital FTE vision. Chapter 14 makes it concrete: Claude Code is the FTE for developers (coding, testing, building), Cowork is the FTE for knowledge workers (documents, data, coordination). Two interfaces, same vision: AI employees accessible to everyone.",
      studyNote: "Complete arc: Chapter 12 (why and what — the Agent Factory paradigm), Chapter 13 (the language — Markdown for specifications), Chapter 14 (the tools — Claude Code and Cowork to actually build and use it). Three chapters, one vision."
    },
    {
      id: 81,
      question: "What does the lesson mean by Claude Code being able to understand project PATTERNS from your codebase?",
      options: { A: "Claude Code memorizes your code permanently", B: "Claude Code reads your existing files and recognizes: your tech stack, naming conventions, code architecture patterns, library preferences, and team style — then uses these to generate new code that matches your existing patterns, not generic patterns.", C: "Pattern recognition is not part of Claude Code", D: "Patterns only apply to UI design" },
      correct: "B",
      explanation: "Pattern recognition from context: Claude Code reads your repository and learns: 'You use Next.js with Tailwind, FastAPI backend, PostgreSQL through an ORM, camelCase for variables.' New code generated matches YOUR patterns, not generic textbook patterns.",
      studyNote: "This is the practical implementation of Chapter 12's context-aware reasoning: Claude Code observes your codebase and reasons 'given their stack and patterns, I'll generate code that fits naturally.' You don't explain your stack — Claude Code reads it."
    },
    {
      id: 82,
      question: "What is the connection between Chapter 14's SKILLS and Chapter 12's claim that 'Your expertise becomes a competitive moat'?",
      options: { A: "Skills are just technical tools with no business value", B: "Chapter 12: domain expertise (the 10% moat) is what generic AI can't replicate. Chapter 14: SKILL.md encodes that 10% into a deployable system. The moat is your expertise; Skills are how you scale it. Encoded expertise = scalable moat.", C: "Moats are only for large companies", D: "Skills commoditize your expertise rather than protecting it" },
      correct: "B",
      explanation: "Chapter 12's moat concept + Chapter 14's Skills = complete strategy. The 10% that generic AI misses IS your moat. A SKILL.md that encodes your domain judgment (the 10%) creates a product that generic AI tools can't replicate — because only YOU have the domain knowledge to write that skill correctly.",
      studyNote: "Marcus's story (Chapter 12) becomes concrete in Chapter 14: Marcus's 15-year healthcare compliance expertise → encoded in SKILL.md files → becomes a Digital FTE. Chapter 14 is HOW Marcus builds that skill. Chapter 12 is WHY it's valuable."
    },
    {
      id: 83,
      question: "What is the complete learning arc of Chapter 14 from Lesson 1 to Lesson 36?",
      options: { A: "A random collection of topics", B: "L1 (origin/paradigm) → L2-3 (install) → L4 (first use) → L5-7 (context+custom) → L8-13 (skills+MCP) → L14-16 (config+hooks+plugins) → L17-19 (autonomous+exercises) → L20-23 (teams) → L24 (scheduling) → L25-29 (Cowork) → L30 (safety) → L31 (docs) → L32-35 (strategy) → L36 (quiz)", C: "Only installation and basic usage", D: "Advanced topics only — basics are skipped" },
      correct: "B",
      explanation: "The progression: Why Claude Code exists (L1) → Get it working (L2-3) → First use (L4) → Make it know your project (L5-7) → Extend with Skills/MCP (L8-13) → Automate and configure (L14-16) → Autonomous iteration (L17-19) → Scale with teams (L20-23) → Schedule tasks (L24) → Cowork for everyone (L25-29) → Safety (L30) → Documents (L31) → Strategy (L32-35) → Assessment (L36).",
      studyNote: "This arc mirrors the learning path from Chapter 12: incubation (early lessons) → specialization (middle lessons, building skills and teams) → production deployment (later lessons, safety, strategy). The chapter IS the Agent Maturity Model in learning form."
    },
    {
      id: 84,
      question: "What does it mean that Chapter 14 has '27 hands-on exercises across 8 modules' for Problem-Solving?",
      options: { A: "27 optional bonus exercises", B: "27 structured exercises building problem decomposition, specification writing, and quality verification across 8 real-world scenario modules — moving from simple tasks to complex multi-step workflows. Practice makes the Director mindset habitual.", C: "27 math problems solved with AI", D: "Exercises are only for absolute beginners" },
      correct: "B",
      explanation: "27 exercises, 8 modules = systematic practice progression. Module 1-2: simple single-file tasks. Module 3-4: multi-file projects. Module 5-6: integrations and APIs. Module 7-8: complex systems. Each module builds on previous skills. 27 exercises = 27 times practicing the Director role.",
      studyNote: "This is how expertise develops: not by reading about orchestration, but by practicing it 27 times across progressively complex scenarios. By exercise 27, the Director mindset is habitual."
    },
    {
      id: 85,
      question: "How does Claude Code address the 'probabilistic outputs require validation' challenge from Chapter 12?",
      options: { A: "Claude Code makes all outputs deterministic", B: "Claude Code runs tests automatically (TDD loop), compares outputs to specifications (validation), iterates when results don't match, and shows you exactly what it changed (git diff review). Multiple validation layers address probabilistic output challenge.", C: "The challenge doesn't apply to Claude Code", D: "Validation must always be done manually" },
      correct: "B",
      explanation: "Claude Code's response to probabilistic outputs: (1) TDD loop — tests catch incorrect outputs automatically, (2) Permission loop — you review before accepting, (3) Git diffs — see exactly what changed, (4) Iterative refinement — Claude Code keeps going until tests pass. Multiple layers catch probabilistic errors.",
      studyNote: "Chapter 12 said: 'Validate all outputs; use specs to constrain variation.' Claude Code implements this: CLAUDE.md constrains variation, tests validate outputs, permission loop enables review, git tracks all changes. The methodology made concrete."
    },
    {
      id: 86,
      question: "What is the practical purpose of studying 'The Creator's Workflow' (Boris Cherny, Lesson 18)?",
      options: { A: "Historical interest only", B: "Cherny's workflow represents the most battle-tested Claude Code usage pattern available — optimized through building Claude Code itself. Studying it provides: optimal task delegation patterns, quality verification approaches, and the right balance of autonomy vs human oversight.", C: "Cherny's workflow is too complex for most users", D: "It only applies to AI tool developers" },
      correct: "B",
      explanation: "Studying the creator's workflow = accelerated wisdom transfer. Boris Cherny had to develop the optimal Claude Code patterns through building Claude Code with Claude Code. Rather than rediscovering those patterns yourself, studying his workflow gives you the optimized patterns directly.",
      studyNote: "This is knowledge leverage: instead of spending months developing optimal Claude Code patterns through trial and error, studying Cherny's workflow gives you proven patterns from the most demanding possible use case."
    },
    {
      id: 87,
      question: "How does Cowork's 'same foundation as Claude Code' benefit knowledge workers who learn both?",
      options: { A: "It creates confusion between two similar tools", B: "Skills written for Claude Code work in Cowork. MCP connections configured for Claude Code work in Cowork. CLAUDE.md concepts translate to Cowork configuration. One learning investment applies to both tools — maximizing return on time spent learning.", C: "Knowledge workers should only use Cowork", D: "The shared foundation only matters for developers" },
      correct: "B",
      explanation: "Shared foundation benefit: Skills (SKILL.md) work in both. MCP servers connect in both. Agent concepts (OODA loop, Skills, MCP) are identical. A knowledge worker who learns Cowork can switch to Claude Code for technical tasks without re-learning the underlying architecture.",
      studyNote: "This is Chapter 12's AAIF standards benefit in practice: shared standards (Claude Agent SDK) create tool portability. Learn once, apply everywhere. The M-Shaped developer can use both tools because the underlying concepts are identical."
    },
    {
      id: 88,
      question: "What is the 'Agent Skills Exercises' structure of progression from 'skill anatomy to production-ready suites'?",
      options: { A: "All exercises are at the same difficulty level", B: "Progressive: anatomy (understand SKILL.md components) → persona writing (define AI role) → diagnostic questions (information gathering) → principles (encode domain rules) → testing (validate behavior) → iteration (refine) → complete skill suite → capstone project (deployable IP)", C: "Only the capstone matters — other exercises are optional", D: "Exercises go from complex to simple" },
      correct: "B",
      explanation: "Progressive skill building: understanding components → writing personas → crafting questions → encoding principles → testing → iterating → complete suite → capstone. Each step builds on previous. The capstone isn't just a test — it's a deployable product built through 27 exercises.",
      studyNote: "This progression mirrors product development: requirements (anatomy) → design (persona+questions+principles) → build (writing the skill) → test → iterate → ship (capstone). Software development principles applied to skill development."
    },
    {
      id: 89,
      question: "What is the full significance of 'General Agents BUILD Custom Agents' in the context of Chapter 14?",
      options: { A: "This is only a theoretical concept", B: "Concrete in Chapter 14: You USE Claude Code (General Agent) to discover what a Custom Agent should do, prototype it, refine requirements, then BUILD the Custom Agent specification. Claude Code is the Incubator that gives birth to Custom Agent products.", C: "Custom Agents can only be built by engineers at large companies", D: "General Agents and Custom Agents compete with each other" },
      correct: "B",
      explanation: "Chapter 14 makes it concrete: use Claude Code to explore customer support requirements → prototype approaches → crystallize what the support bot should do → WRITE the Custom Agent specification → build it (Parts 5-7). Claude Code was the discovery tool; the Custom Agent is the product.",
      studyNote: "This is the single most important insight connecting Chapter 12 (theory) and Chapter 14 (practice): your daily Claude Code usage IS the incubation phase. Every project you explore with Claude Code is potential material for a Custom Agent product."
    },
    {
      id: 90,
      question: "What does the Claude Code 'origin story' teach about where to look for AI innovation opportunities?",
      options: { A: "Innovation only comes from building new AI models", B: "Look for 'Product Overhang' — places where AI capability already exists but lacks the right interface. Claude's reasoning was ready; it just needed filesystem access. Your domain has similar latent opportunities waiting for the right AI interface.", C: "Innovation requires large research teams", D: "The origin story only applies to coding tools" },
      correct: "B",
      explanation: "The origin story lesson: don't only look for new AI capabilities — look for existing capabilities waiting for the right product. Ask: 'What AI capability exists that lacks a useful interface in my domain?' That's where the next Claude Code-scale opportunity lives.",
      studyNote: "Applying to GIAIC student context: your domain expertise + existing AI capability + right interface (Skills + MCP) = Product Overhang opportunity. The capability exists; you provide the domain expertise interface."
    },
    {
      id: 91,
      question: "What is 'Section B: Skills, Subagents, and MCP' the KEY section for Digital FTE creation?",
      options: { A: "Section A is more important for Digital FTEs", B: "Section B provides the three components of Digital FTE capability: Skills (expertise/training), MCP (connectivity/hands), and Subagents (delegation). These three combined with an autonomous loop (Lesson 24) = complete Digital FTE architecture.", C: "All sections are equally important", D: "Section E is the key section for Digital FTEs" },
      correct: "B",
      explanation: "From Chapter 12's Digital FTE definition: Model (brain) + MCP (hands) + Skills (training) + Autonomous Loop (shift) = Digital FTE. Section B covers MCP and Skills. Lesson 24 covers Autonomous Loop. Section A covers the brain (Claude Code setup). All sections contribute, but B is the capability layer.",
      studyNote: "Digital FTE equation: General Model (Section A setup) + MCP & Tooling (Section B, Lesson 12) + Agent Skills (Section B, Lessons 8-10) + Autonomous Loop (Section C, Lesson 24) = Digital FTE. Map the equation to the lessons."
    },
    {
      id: 92,
      question: "What makes Claude Code's 'PR throughput jump of 67%' evidence of genuine productivity improvement?",
      options: { A: "67% is an impressive marketing number", B: "PR (pull request) throughput is an objective, measurable metric tracked in git. A 67% increase in PRs merged means 67% more code shipped and reviewed — real output, not self-reported productivity perception. Objective evidence of the claim.", C: "Pull request throughput is an irrelevant metric", D: "67% improvement happens naturally without AI tools" },
      correct: "B",
      explanation: "Pull request throughput = objective business metric. You can't fake PRs merged. 67% more PRs merged = 67% more code shipped. This is the kind of objective, measurable evidence Chapter 12's convergent validation framework requires: not 'developers feel more productive' but 'X% more code shipped.'",
      studyNote: "Apply Chapter 12's critical evaluation framework to this data: Source? Anthropic's own internal git data (self-reported but objective metric). Incentive? Want to sell Claude Code (potential bias). Cross-reference? Consistent with 5 PRs/day vs 1-2 industry baseline."
    },
    {
      id: 93,
      question: "What does '(almost entirely) word-of-mouth growth to $1B ARR' mean for the Developer Survey's 84% adoption claim?",
      options: { A: "The two data points are unrelated", B: "Convergent validation: $1B ARR from word-of-mouth (Chapter 14 data) + 84% developer adoption in Stack Overflow Survey (Chapter 12 data) from independent sources both confirm AI coding tools have genuine mainstream adoption and business value.", C: "The two data points contradict each other", D: "Only one of these data points should be trusted" },
      correct: "B",
      explanation: "Cross-chapter convergent validation: Chapter 12 (Stack Overflow survey, independent) + Chapter 14 (Claude Code $1B ARR, from Anthropic but objective revenue metric) both signal the same thing. Two independent sources confirming AI coding tool mainstream adoption.",
      studyNote: "Apply Chapter 12's convergent validation framework to Chapter 14 data: when you see the same signal from multiple independent sources (survey data + revenue data), you're looking at genuine validation, not single-source hype."
    },
    {
      id: 94,
      question: "What is the relationship between HOOKS (Lesson 15) and the QUALITY-GATED characteristic of AIDD?",
      options: { A: "Hooks are unrelated to quality", B: "AIDD characteristic 4 = Quality-Gated (automated validation at every step). Hooks implement this: pre-write hooks validate before saving, post-write hooks run tests after saving, error hooks log issues. Hooks ARE the quality gates at the automation layer.", C: "Quality gates require manual review, not automation", D: "Hooks only handle error conditions" },
      correct: "B",
      explanation: "Chapter 12 AIDD characteristic: Quality-Gated. Chapter 14 implementation: hooks. Post-write hook → auto-run tests every time Claude Code saves a file. Pre-command hook → validate before executing. Error hook → log and alert automatically. Hooks are quality gates made automatic.",
      studyNote: "AIDD characteristics (Chapter 12 theory) → AIDD implementation (Chapter 14 tools): Quality-Gated = hooks, Version-Controlled = git integration, Human-Verified = permission loop, Agent-Orchestrated = agent teams. Each characteristic has a concrete Chapter 14 implementation."
    },
    {
      id: 95,
      question: "How does Chapter 14 support the GIAIC exam format of 65 questions in 95 minutes?",
      options: { A: "Chapter 14 is too advanced for the exam", B: "Chapter 14's content (practical application of Chapters 12 and 13) enables exam fluency: understanding HOW Claude Code works reinforces WHY Agent Factory concepts matter (Ch12) and confirms understanding of Markdown specifications (Ch13). Practical context aids theoretical recall.", C: "Chapters 12 and 13 are sufficient for the exam", D: "Chapter 14 adds too much content to remember" },
      correct: "B",
      explanation: "Exam preparation benefit: studying Claude Code practical operations (Chapter 14) creates mental anchors for Chapter 12 theoretical concepts. 'OODA loop' becomes memorable when you've watched Claude Code actually debug through Observe → Orient → Decide → Act cycles.",
      studyNote: "Study strategy for the exam: read Chapter 12 (theory), apply in Chapter 13 (Markdown practice), see in action in Chapter 14 (Claude Code). The three chapters create three different neural representations of the same concepts — deeper retention."
    },
    {
      id: 96,
      question: "What does it mean for the EXAM that all three chapters (12, 13, 14) are tested in GAF1 (General Agents Fundamentals Exam 1)?",
      options: { A: "You only need to study one chapter", B: "The exam tests conceptual understanding (Ch12), practical application (Ch13: Markdown), and tool proficiency (Ch14: Claude Code/Cowork). Questions may combine concepts: 'What does this CLAUDE.md achieve and why is it needed?' requires Ch12 knowledge (statelessness) + Ch14 knowledge (CLAUDE.md).", C: "Each chapter has its own separate exam", D: "Chapter 12 is not covered in GAF1" },
      correct: "B",
      explanation: "GAF1 tests integrated understanding across all three chapters. Example combined question: 'When would you use an ordered list vs unordered list in a CLAUDE.md specification?' requires Ch13 (list syntax rules) + Ch14 (CLAUDE.md purpose) + Ch12 (statelessness it solves).",
      studyNote: "Exam preparation: study Chapter 12 foundational concepts, Chapter 13 Markdown syntax, Chapter 14 practical operations. But also study HOW they connect: SDD (Ch12) uses Markdown (Ch13) executed through Claude Code (Ch14). Integration questions reward integrated understanding."
    },
    {
      id: 97,
      question: "What is the most important practical skill the GIAIC student should have after completing Chapter 14?",
      options: { A: "Memorizing all 35 lesson titles", B: "The ability to start a Claude Code session, load a CLAUDE.md with project context, give a clear goal, review and approve Claude's work through the permission loop, and iterate toward a working solution — the complete Director workflow.", C: "Installing Claude Code without help", D: "Building a complete Digital FTE immediately" },
      correct: "B",
      explanation: "The complete Director workflow: start Claude Code → provide context (CLAUDE.md) → give clear goal → review proposals (permission loop) → approve/reject/redirect → iterate → validate against specifications. This is the practical skill that enables everything else — and it's the daily practice.",
      studyNote: "Daily practice builds the Director mindset: clear goals → give context → review work → iterate. Start with small projects (non-sensitive). Build toward complex workflows. The habit built in small projects scales to enterprise-level work."
    },
    {
      id: 98,
      question: "What is the meta-lesson of Chapter 14 for understanding the future of software development?",
      options: { A: "Developers will all be replaced by AI", B: "The Developer's role has permanently shifted: from 'person who types implementation code' to 'person who directs AI to write implementation code.' Claude Code is the tool that makes this shift concrete — the rest of the industry is following where Claude Code is already.", C: "AI tools are just a temporary trend", D: "Only senior developers benefit from AI tools" },
      correct: "B",
      explanation: "Chapter 14's meta-lesson: Claude Code isn't a productivity hack — it's a demonstration of the permanent role shift described in Chapter 12. Every Claude Code session you practice IS practicing being the developer of the future. The habit you build now is the career advantage of 2026-2030.",
      studyNote: "Chapter 12 predicted: developers shift from coders to orchestrators. Chapter 14 gives you the tool to make that shift. Using Claude Code daily is practicing being a 2026 developer. The opportunity window (Ch12) is right now."
    },
    {
      id: 99,
      question: "How does Claude Code + Cowork together represent the 'Agent Factory for Everyone' vision?",
      options: { A: "They are redundant tools that compete", B: "Claude Code = Agent Factory for developers (build software, write code, deploy systems). Cowork = Agent Factory for knowledge workers (analyze documents, coordinate workflows, manage information). Together, they make the Agent Factory accessible to EVERYONE, not just technical users.", C: "Only one tool is needed", D: "The Agent Factory vision requires more tools beyond Code and Cowork" },
      correct: "B",
      explanation: "Complete vision: Chapter 12 describes the Agent Factory (building AI workers). Chapter 14 provides two implementations: Claude Code (developer-facing factory) and Cowork (knowledge worker-facing factory). Together: any professional can participate in building and using Digital FTEs.",
      studyNote: "Chapter 14 closes the loop on Chapter 12's vision: Agent Factory paradigm → described (Ch12) → language for specs (Ch13) → tools to implement (Ch14: Code + Cowork). Three chapters = one complete system for AI-native development."
    },
    {
      id: 100,
      question: "What is the SINGLE most important insight that connects Chapters 12, 13, and 14?",
      options: { A: "AI will replace all human workers", B: "You are the DIRECTOR: Chapter 12 explains the Director role and why it matters. Chapter 13 teaches you the specification language (Markdown) Directors use. Chapter 14 gives you the tool (Claude Code) Directors use to execute. Together: you become the Director.", C: "Technology is advancing too fast to keep up", D: "Only large companies can benefit from AI" },
      correct: "B",
      explanation: "The complete arc: Chapter 12 = why your role is Director (orchestrator of AI systems), not Typist (writer of code). Chapter 13 = the Director's language (Markdown specifications that direct AI precisely). Chapter 14 = the Director's tool (Claude Code that executes your specifications). Three chapters building one capability: YOU as Director.",
      studyNote: "Exam summary: Ch12 = WHY (Agent Factory paradigm, Director role, inflection point). Ch13 = HOW to communicate (Markdown as specification language). Ch14 = HOW to execute (Claude Code and Cowork as Director's tools). Study all three as ONE integrated system."
    }
  ]
}
