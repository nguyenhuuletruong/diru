---
publish: false
tags:
  - seed
  - product
  - CS-329Z
aliases:
  - en/cs-329z-engineering-ai-agents---my-course-notes
---
Hi guys,

Here are the recaps of what I understood when joined the course "CS 329Z Engineering AI Agents", which is taught by Stanford University

%%
English tutor review: intro paragraph (original kept above).

Revised: Here is a recap of what I understood when I joined class 1 of the course "CS 329Z Engineering AI Agents", which is created and taught by Stanford University.

Why: "recap what" needs "of" (a recap of something). "understand ... when join" mixes tenses and drops the subject, so use the past tense "understood" and "I joined" ("attended" also works and is more natural for a class). The doubled quotation marks and the leading hash symbol look like a typing slip, so I removed them. "opened" is not the usual word for a course; "taught" or "offered" is. A comma is needed before "which" because it adds extra information.
%%

I always keep my recap to these section:
1. The learning goal: What do you need to answer at the end of the class
2. The terms: the key concept you need to know
3. The applications (if any): how do I apply these to my project
4. My thought (if any): I try to write everything I remember, learn during the class

%%
English tutor review: the four sections (original kept above).

Revised lead-in: I always organize my recap into these sections:

Revised 1: The learning goal: what I should be able to answer at the end of the class

Revised 2: The terms: the key concepts I need to know

Revised 3: The applications (if any): how I apply these to my project

Revised 4: My thoughts (if any): I try to write down everything I remember and learned during the class

Why: "these section" must be plural. "keep ... to" is not idiomatic; "organize into" fits. Items 1 and 2 switch to "you" while the rest of the note says "I", so I made them first person. Item 3 is a statement, so "how I apply" (not "how do I apply"). "thought" becomes "thoughts" because it covers several. "remember, learn" mixes forms; "remember and learned" keeps both in the past tense, and "write down" is the usual phrase for noting something.
%%

Beside the CS 329Z, here are the books I use during the course:
- [[Build an AI Agent (From Scratch), Hur & Song, Manning 2026 (now shorten as BAA)]]
- [[Foundations of Large Language Models, Xiao & Zhu, 2025 (now shorten as FLLM)]]
- [[Google "Agents" whitepaper, Wiesinger et al., 2024 (now shorten as GAW)]]
- [[Designing Multi-Agent Systems, Victor Dibia, 2025 (now shorten as DMAS)]]
- [[AI Product Management, Aman Khan, O’Reilly 2026 (early release) (now shorten as AIPM)]]

%%
English tutor review: the book list (original kept above).

Revised lead-in: Besides CS 329Z, here are the books I use during the course:

Revised abbreviations: write "(abbreviated as BAA)", "(abbreviated as FLLM)", "(abbreviated as GAW)", "(abbreviated as DMAS)" and "(early release; abbreviated as AIPM)" in place of "(now shorten as ...)".

Why: "Beside" means next to something; "Besides" means in addition to it. No "the" is needed before a course name like CS 329Z. "shorten as" should be "abbreviated as" (or "shortened to"), and "now" is not needed. The last line has two parentheses in a row, so I merged them with a semicolon.
%%

---

## Course syllabus (self-study)

**CS 329Z Engineering AI Agents: Self-Study Syllabus** · December 2026

Source course: Stanford CS 329Z, Fall 2026 (Diyi Yang, Michael Ryan, John Yang), https://cs329z.stanford.edu/. Slides, videos and readings are linked from the schedule section of that page.

My goal: understand how agents work well enough to design, evaluate and ship my product's agent, and to speak about it like an AI PM.

### 1. How to use this syllabus

**Pace.** 19 lectures plus a demo day, spread over 12 weeks at about 1 hour a day. This matches the rhythm of my roadmap: Mon to Thu study, Fri and Sat apply to my product, Sunday off.


### 2. Course map at a glance

| Week | Module | Lectures | Phase |
|---|---|---|---|
| 1 | A. Foundations | L1, L2 | Phase 1 (LLM foundations) |
| 2 | B. Building blocks | L3, L4 | Phase 2 (RAG, tools) |
| 3 | B. Building blocks | L5, L6 | Phase 2 |
| 4 | C. Advanced architecture | L7, L8 | Phase 2 (memory, multi-agent) |
| 5 | C. Advanced architecture | L9, L10 | Phase 2 to 3 |
| 6 | D. Data | L11, L12 | Phase 3 (evals) |
| 7 | E. Evaluation | L13, L14 | Phase 3 |
| 8 | E. Evaluation | L15, L16 | Phase 3 |
| 9 | F. Shipping responsibly | L17 | Phase 4 (trust and risk) |
| 10 | G. Frontier | L18, L19 | Phase 4 |
| 11 | Capstone | Build and measure | Phase 3 to 4 |
| 12 | Capstone | Demo day, open problems | Phase 5 (portfolio) |

**Milestones (mirroring the Stanford deadlines):**
- End of week 2: **Project proposal** (1 page): which product workflow I will turn into an agent, for whom, and how I will know it works.
- End of week 5: **Design doc v1** (2 pages).
- End of week 6: **Midpoint demo**: a 3 minute screen recording of the agent working on 3 real cases.
- End of week 8: **Evals report v1**.
- Week 12: **Demo day and final report**: a 10 minute demo plus 2 to 4 page write-up. This becomes portfolio case study 1.

### 3. Module A: Foundations (week 1)

#### [[L1. Foundations of agentic systems]] (Stanford: Wed Sep 23)
- **Watch:** [video](https://youtu.be/DGI4vucR71w) · [slides](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf)
- **My recap:** the recap above is my own notes for this lecture.
- **Learning goal:** explain what an agent is, how it differs from a single LLM call and from a fixed workflow, and what a "compound AI system" is.
- **Key concepts:** agent = model + tools + loop; workflow vs agent; compound AI systems; autonomy levels; cost and reliability tradeoffs; why benchmark scores alone mislead ("AI Agents That Matter").
- **Read from my books:** BAA Ch 1; GAW sections "What is an agent" and "Cognitive architecture"; DMAS Ch 1 (when not to use agents).
- **Stanford readings:** The Shift from Models to Compound AI Systems; LLM Powered Autonomous Agents (Lilian Weng); AI Agents That Matter.
- **Product lab:** take my red-line decision list. Draw the practice module as boxes: which steps are fixed code, which are single LLM calls, which need a loop. Mark each "workflow" or "agent" and write one sentence of why.

#### [[L2. LLMs for builders]] (Mon Sep 28)
- **Watch:** [video](https://youtu.be/Vr1NzH8bT44) · [slides](https://web.stanford.edu/class/cs329z/slides/lecture02.pdf)
- **Learning goal:** explain decoding, attention and post-training at an intuitive level, and why context engineering is the main lever a builder controls.
- **Key concepts:** tokens; attention; KV cache; context window; temperature and sampling; SFT and RLHF; hallucination; context engineering (what goes into the window, in what order, at what cost).
- **Read from my books:** FLLM Ch 2 (generative models, long context), FLLM Ch 4 (alignment) skim; BAA Ch 2 (LLMs as the brain, five context strategies in Ch 1).
- **Stanford readings:** Attention Is All You Need (figures only); Effective Context Engineering for AI Agents (Anthropic).
- **Product lab:** take one production prompt. List every block that enters the context (system prompt, user input, retrieved text, tool results, history) with its token count. Remove or compress the biggest block and compare outputs on 10 real examples.

### 4. Module B: Building blocks (weeks 2 to 3)

#### [[L3. RAG: retrieval pipelines and agentic RAG]] (Wed Sep 30)
- **Watch:** [video](https://youtu.be/psLc-46GqY0)
- **Learning goal:** design a retrieval pipeline end to end and know when the agent should decide what to retrieve.
- **Key concepts:** chunking; embeddings; dense vs keyword (BM25) vs hybrid retrieval; reranking; late interaction (ColBERT); agentic RAG (retrieval as a tool the agent calls); RAG quality metrics (context relevance, groundedness, answer relevance).
- **Read from my books:** BAA Ch 5 (four search methods, callbacks, 99% token saving example); FLLM Ch 3 (RAG section); GAW "Data stores".
- **Stanford readings:** Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks; Dense Passage Retrieval; ColBERT.
- **Product lab:** write 20 real questions users ask in my practice module, with the document passage that answers each. Measure how often the current retrieval returns the right passage in the top 5 (recall@5). This is my first number.

#### [[L4. Tool use, function calling and MCP]] (Mon Oct 5)
- **Watch:** [video](https://youtu.be/s0S38lz6O7M) · [slides](https://web.stanford.edu/class/cs329z/slides/lecture04.pdf)
- **Learning goal:** define good tools, explain who executes a tool call, and know what MCP standardizes.
- **Key concepts:** function calling; JSON schemas; tool descriptions as prompts; extensions vs functions vs data stores; MCP server and client; tool-use benchmarks.
- **Read from my books:** BAA Ch 3; GAW "Tools" (extensions, functions, data stores); DMAS Ch 12 (MCP and A2A).
- **Stanford readings:** Toolformer; Gorilla; Model Context Protocol Specification.
- **Product lab:** write the tool list for my practice module: name, one-line purpose, inputs, outputs, failure modes. Rewrite the 3 vaguest descriptions. Build track: wrap one of my product's APIs as an MCP server.

#### [[L5. Frameworks, harnesses and observability]] (Wed Oct 7)
- **Watch:** [video](https://youtu.be/q0Q-Hy8TTps)
- **Learning goal:** decide build vs framework, and explain why the harness around a model matters as much as the model.
- **Key concepts:** DSPy (declarative LM programs); LangGraph (state graphs); agent harness; orchestration; tracing and spans; OpenTelemetry.
- **Read from my books:** DMAS Ch 9 (what about frameworks, ten capabilities) and Ch 4 (OpenTelemetry, middleware); BAA Ch 1 (harness engineering) and Ch 4 (ExecutionContext).
- **Stanford readings:** DSPy; LangGraph Overview; HarnessTax.
- **Product lab:** add tracing to one agent run (LangSmith, Langfuse, Arize Phoenix or plain logs). Capture each step: input, model call, tool call, output, tokens, latency. Without traces, the evaluation weeks cannot work.

#### [[L6. Agent design patterns]] (Mon Oct 12)
- **Watch:** [video](https://youtu.be/JC_pLC5EX_w) · [slides](https://web.stanford.edu/class/cs329z/slides/lecture06.pdf)
- **Learning goal:** choose among workflow patterns and agent patterns for a given task, and manage context over a long run.
- **Key concepts:** prompt chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer; ReAct; Reflexion; CodeAct (code as action); planning; context compaction.
- **Read from my books:** BAA Ch 4 (ReAct agent), Ch 7 (planning and reflection), Ch 8 (code execution); DMAS Ch 2 (pattern spectrum).
- **Stanford readings:** ReAct; Building Effective AI Agents (Anthropic); Reflexion.
- **Product lab:** for each step of my practice module, pick a pattern and justify it in one line. Build track: implement a minimal ReAct loop following BAA Ch 4 and run it on 5 tasks from my product.
- **Milestone: project proposal.**

### 5. Module C: Advanced architecture (weeks 4 to 5)

#### [[L7. Memory architectures]] (Wed Oct 14)
- **Watch:** [video](https://youtu.be/qh5tP6PBZ6U) · [slides](https://web.stanford.edu/class/cs329z/slides/lecture07.pdf)
- **Learning goal:** separate short-term, session and long-term memory and decide what my product should remember.
- **Key concepts:** working memory vs episodic vs semantic memory (CoALA); memory as an OS (MemGPT paging); reflection-based memory (Generative Agents); extract, dedupe, store, retrieve; storage vs presentation; multi-agent shared memory.
- **Read from my books:** BAA Ch 6; DMAS Ch 4 (agent-managed memory).
- **Stanford readings:** Cognitive Architectures for Language Agents; MemGPT; Generative Agents.
- **Product lab:** list 10 facts about a user or account that my product should remember across sessions, and 5 it must never store. Write the extraction prompt for one fact type.

#### [[L8. Multi-agent systems]] (Mon Oct 19)
- **Watch:** [video](https://youtu.be/TlX_ft_PQIM) · [slides](https://web.stanford.edu/class/cs329z/slides/lecture08.pdf)
- **Learning goal:** know when splitting into multiple agents helps, which orchestration pattern to use, and the common ways they fail.
- **Key concepts:** workflow vs agent-as-tool vs handoff/transfer; group chat; plan-based orchestrator; termination conditions; A2A; failure taxonomy (spec errors, inter-agent misalignment, weak verification); cost of coordination.
- **Read from my books:** BAA Ch 9; DMAS Ch 2, 6, 7 (workflows, autonomous orchestration); DMAS Ch 10 and 11 (multi-agent won on research tasks, lost on simple ones at 43x cost).
- **Stanford readings:** AutoGen; Why Do Multi-Agent LLM Systems Fail?; Towards a Science of Scaling Agent Systems.
- **Product lab:** argue on one page whether my practice module needs one agent or several. Include a cost estimate for both. Default to one agent unless I can name the specific failure a split fixes.

#### [[L9. Optimization: prompts and weights]] (Wed Oct 21)
- **Watch:** [video](https://youtu.be/e_m99aR7_3Q)
- **Learning goal:** explain the order of optimization: system design first, automatic prompt optimization next, fine-tuning last.
- **Key concepts:** prompt optimization (MIPROv2, GEPA reflective evolution); few-shot demo selection; SFT; RL with verifiable rewards (GRPO from DeepSeekMath); cost vs quality curve.
- **Read from my books:** DMAS Ch 11; FLLM Ch 3 ("learning to prompt") and Ch 4 (fine-tuning, RLHF).
- **Stanford readings:** GEPA; Optimizing Instructions and Demonstrations for Multi-Stage LM Programs; DeepSeekMath (GRPO section).
- **Product lab:** revisit my "prompting, RAG or fine-tune" decision tree. Add a fourth branch, "automatic prompt optimization", and say which red lines it fits.

#### [[L10. Guest: Terminal-Bench]] (Mon Oct 26)
- **Watch:** [video](https://youtu.be/7GW-9ug2nvw)
- **Learning goal:** see how a hard, realistic agent benchmark is built: tasks, harness, verification.
- **Key concepts:** task specification; containerized environments; test-based verification; leaderboard design; harness effects on scores.
- **Read from my books:** BAA Ch 8 (workspaces, sandboxes).
- **Stanford readings:** Terminal-Bench paper and project site.
- **Product lab:** write 3 tasks from my product in Terminal-Bench style: instruction, starting state, and an automatic check that decides pass or fail.
- **Milestone:** **Design doc v1** (2 pages: goal, tools, memory, retrieval, human approval points, risks, a reason for each choice).

### 6. Module D: Data (week 6)

#### [[L11. Data for agentic systems]] (Wed Oct 28)
- **Watch:** [video](https://youtu.be/HbgZFwWj4vY) · [slides](https://web.stanford.edu/class/cs329z/slides/lecture11.pdf)
- **Learning goal:** design a data flywheel where production traces improve the agent.
- **Key concepts:** traces as data; data flywheel; synthetic data generation; annotation with LLMs; privacy filtering.
- **Read from my books:** BAA Ch 10 (evaluation flywheel); DMAS Ch 14 (pre-filtering, checkpointing, cost tracking).
- **Stanford readings:** Data Flywheels for LLM Applications; LLMs for Data Annotation and Synthesis: A Survey.
- **Product lab:** sketch the flywheel for my product: what gets logged, who labels it, where it feeds back (prompt, retrieval, eval set). Generate 20 synthetic edge cases for my module and keep the 10 that look realistic.

#### [[L12. Data selection and quality]] (Mon Nov 2)
- **Watch:** [video](https://youtu.be/y2cwbmOy12U)
- **Learning goal:** explain why a small set of high-quality examples beats a large noisy set, and how to validate validators.
- **Key concepts:** LIMA (less is more); data filtering; criteria drift; aligning LLM evaluators with human preference; scaling task data (SWE-smith).
- **Read from my books:** FLLM Ch 4 (getting fine-tuning data, fine-tuning with less data).
- **Stanford readings:** LIMA; Who Validates the Validators?; SWE-smith.
- **Product lab:** clean my 30 real cases: remove duplicates, mark ambiguous ones, make sure hard cases are at least 30%.
- **Milestone:** **Midpoint demo** (3 minute recording on 3 real cases).

### 7. Module E: Evaluation (weeks 7 to 8)

This is the module that sets me apart as an AI PM. Do not cut it.

#### [[L13. Evaluation fundamentals and benchmark design]] (Wed Nov 4)
- **Watch:** [video](https://youtu.be/_iVIugwpiUI) · [slides](https://web.stanford.edu/class/cs329z/slides/lecture13.pdf)
- **Learning goal:** design an evaluation that measures what users care about and is hard to game.
- **Key concepts:** final output vs component vs trajectory evaluation; task validity; outcome validity; contamination; small but representative sets (tinyBenchmarks); error analysis before metrics.
- **Read from my books:** BAA Ch 10; DMAS Ch 10 (evaluation-driven development, 5-step plan).
- **Stanford readings:** Establishing Best Practices for Building Rigorous Agentic Benchmarks; tinyBenchmarks.
- **Product lab:** run the agent on my 30 to 50 cases. Do open error analysis: write a note per failure, group into 5 to 7 failure types, count them.

#### [[L14. Fireside chat with Andrew Ng]] (Mon Nov 9)
- **Watch:** [video](https://youtu.be/aDHf1r6ZZRA)
- **Learning goal:** hear how a practitioner prioritizes in agent building (fast iteration, evals, agentic workflows).
- **Key concepts:** agentic workflows; speed of iteration; where value accrues in the stack.
- **Read from my books:** AIPM Ch 1 and 2 (AI PM playground, vibe-coding prototypes, when to hand off to engineering).
- **Product lab:** write 5 takeaways and turn each into one action for my product this month.

#### [[L15. LLM-as-judge and evaluation infrastructure]] (Wed Nov 11)
- **Watch:** [video](https://youtu.be/J61-q-mk9y0) · [slides](https://web.stanford.edu/class/cs329z/slides/lecture15.pdf)
- **Learning goal:** build an LLM judge I can trust, and wire evals into my development loop.
- **Key concepts:** pairwise vs pointwise judging; position and verbosity bias; PASS/FAIL rubrics over 1 to 10 scales; judge agreement with humans; auto-generated metrics (AutoMetrics, AutoLibra); evals in CI.
- **Read from my books:** BAA Ch 10 (taxonomy to rubric to metric, judges in CI); DMAS Ch 10.
- **Stanford readings:** Demystifying Evals for AI Agents (Anthropic); Judging LLM-as-a-Judge with MT-Bench; AutoMetrics.
- **Product lab:** write a judge prompt for my most common failure type. Run it on 30 hand-labeled cases. Compute agreement with my labels. Iterate until above 85%.

#### [[L16. Guest: the evolution of coding evals, SWE-bench]] (Mon Nov 16)
- **Watch:** [video](https://youtu.be/heiGKFgvJvk)
- **Learning goal:** learn from the best-known agent benchmark: real tasks, executable checks, and how benchmarks saturate.
- **Key concepts:** real GitHub issues as tasks; tests as ground truth; Verified subsets; leakage and saturation.
- **Read from my books:** DMAS Ch 15 (software engineering agent).
- **Stanford readings:** SWE-bench.
- **Product lab:** fix my top failure type with 2 candidate changes, rerun the eval set, record before and after with cost and latency.
- **Milestone:** **Evals report v1** (2 pages: test set, failure taxonomy, before and after numbers, cost per task, lessons).

### 8. Module F: Shipping responsibly (week 9)

#### [[L17. Agent safety and guardrails]] (Wed Nov 18)
- **Watch:** [video](https://youtu.be/svGRZtwuUs4) · [slides](https://web.stanford.edu/class/cs329z/slides/lecture17.pdf)
- **Learning goal:** threat-model an agent: what can leak, what can be injected, what actions need a human.
- **Key concepts:** prompt injection (direct and indirect); data exfiltration; privacy norms in action (contextual integrity); sandboxing; least privilege for tools; human-in-the-loop approval; undo and audit logs.
- **Read from my books:** DMAS Ch 13 (ethics, deployment checklist) and Ch 3 (interruptibility, observability UX); BAA Ch 5 (callbacks for human approval), Ch 8 (sandboxes).
- **Stanford readings:** PrivacyLens; Searching for Privacy Risks in LLM Agents via Simulation; Contextualized Privacy Defense for LLM Agents.
- **Product lab:** list every action the agent can take. Classify each: fully automatic, needs approval, never AI. Write 5 injection attempts hidden in a document and test whether the agent obeys them.

### 9. Module G: Frontier (week 10)

#### [[L18. Coding and software agents]] (Mon Nov 30)
- **Watch:** [video](https://youtu.be/kx6314HoVPI)
- **Learning goal:** understand agent-computer interfaces and long-running harnesses, and use a coding agent to prototype product features faster.
- **Key concepts:** agent-computer interface design (SWE-agent); open platforms (OpenHands); CLAUDE.md style project memory; long-running agents with progress files and checkpoints.
- **Read from my books:** BAA Ch 8 (workspaces, skills); DMAS Ch 15; AIPM appendix (coding-agent prompting guide).
- **Stanford readings:** SWE-agent; OpenHands; Claude Code: Best Practices for Agentic Coding; Effective Harnesses for Long-Running Agents.
- **Product lab:** use a coding agent to build a small internal tool for my eval set (a page that shows cases, agent output and judge verdict side by side).

#### [[L19. Proactive agents and personal user models]] (Wed Dec 2)
- **Watch:** [video](https://youtu.be/qGPH0rxoBwE) · [slides](https://web.stanford.edu/class/cs329z/slides/lecture19.pdf)
- **Learning goal:** see where agents go next: acting before being asked, based on a model of the user.
- **Key concepts:** general user models from computer use; next-action prediction; proactivity vs interruption cost; consent.
- **Read from my books:** DMAS Ch 3 (delegation design, cost awareness); BAA Ch 6 (long-term memory).
- **Stanford readings:** Creating General User Models from Computer Use; Learning Next Action Predictors from Human-Computer Interaction.
- **Product lab:** list 3 moments where my product could act proactively. For each, write the trigger, the action, how the user can say no, and the metric that shows it helps.

### 10. Capstone (weeks 11 to 12)

#### Week 11: Build and measure
- Apply the best 2 fixes from my evals report, rerun the full eval set, update cost per task.
- Choose 3 to 5 product metrics (acceptance rate, time saved, cost per task) and start logging real numbers.

#### Week 12: Demo day and open problems (Stanford: Wed Dec 9)
- **Open problems session:** write one page on the 3 problems I still cannot solve in my product (for example reliability on long tasks, evaluation of open-ended outputs, cost at scale) and what research would help.
- **Demo:** a 10 minute recording: the problem, the agent architecture, a live run, the eval numbers before and after, what I would do next.
- **Final report** (2 to 4 pages): reuse the design doc and evals report. This becomes portfolio case study 1.

### 11. Self-check after each module

Ask the same three questions as my roadmap:
- Do I have a concrete output?
- Does it have numbers or clear reasons?
- Did my product change because of what I learned? If not, spend more of the next module on the lab.

Quick oral test: explain the module's main idea in 2 minutes, in Vietnamese, to someone non-technical. If I stumble, revisit the book chapter.

### 12. Optional homework and sources

**Homework.** Both Stanford assignments are Python projects managed with `uv` and need a paid API key. [HW1](https://github.com/cs329z/assignment1-harness) builds a terminal assistant over an email corpus: priority pipelines, search, Q and A, then an agent with tools and memory tested by simulated users. [HW2](https://github.com/cs329z/assignment2-harness) builds an evaluation task with the Harbor framework and needs Docker. Do HW1 if I want to write an agent loop myself; do HW2 only after Module E, once I have my own golden set.

**Sources**
- [CS 329Z: Engineering AI Agents, Stanford, Fall 2026](https://cs329z.stanford.edu/): schedule, slides, videos, readings.
- [assignment1-harness](https://github.com/cs329z/assignment1-harness) and [assignment2-harness](https://github.com/cs329z/assignment2-harness): homework descriptions.
