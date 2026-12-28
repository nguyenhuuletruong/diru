---
publish: false
---
# Learning Objective:
Explain why agent skills exist, how progressive disclosure keeps the prompt small, how a skill is packaged, and how skills fit into a three-tier tool hierarchy.

## Why agent skills exist
Agent skills were introduced by Anthropic in 2025 to solve two bottlenecks that appear as agents gain capabilities:
- Prompt token bloat and degraded tool selection
- Tool portability

### 1. Preventing token bloat and improving tool accuracy
Protocols like MCP make tools easy to integrate and reuse. However, connecting just a few MCP servers can flood an agent with dozens or hundreds of tool definitions. Packing all of those detailed schemas into every prompt causes two problems:
- **Wasted tokens and higher API costs:** If an agent has 100 tools but a typical request needs only one or two, the other 98 definitions waste tokens on every call.
- **Degraded tool selection:** As tool definitions take up more of the prompt, the LLM's ability to choose the right tool drops.

Agent skills solve this with progressive tool-information disclosure, in three levels:
- **Level 1 (always in the prompt):** Only the skill's `name` and a short one-line `description`, stored as YAML front matter, are loaded into the system prompt. This costs roughly 100 tokens.
- **Level 2 (loaded on demand):** Only when the LLM decides a skill is relevant does it use a workspace CLI tool, such as `bash_tool`, to read the full `SKILL.md` documentation.
- **Level 3+ (bundled resources):** Additional scripts, text files, or data inside the skill folder are loaded only when needed.

### 2. Solving tool portability
Each skill is packaged as a single self-contained folder that contains:
- A `SKILL.md` file with the overview and usage instructions
- Any supporting scripts

Because the documentation and execution code live together in one folder, a skill can be copied and reused across different environments or agents.

## Hierarchical, cache-friendly tool architecture
From a context-engineering view, agent skills move bulky tool definitions out of the prompt and into a workspace filesystem. This creates a three-tier tool hierarchy:
- **Level 1: Core tools.** A small, fixed set of gateway tools, such as `execute_python`, `bash_tool`, and `upload_file`. They stay in the prompt and keep it prompt-cache friendly.
- **Level 2: Installable tools (Agent Skills).** Each skill is summarized in the prompt, with its full instructions stored in the filesystem.
- **Level 3: Generated tools.** One-off Python code that the LLM writes and runs on the fly when no pre-built skill exists.

## Related
- [MCP server splitting criteria](MCP%20server%20splitting%20criteria.md): when to expose a capability as an MCP server instead of a skill.
