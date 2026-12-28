---
publish: false
---
# Learning Objective:
Decide how to divide capabilities across MCP servers, based on domain boundaries, context cost, execution environment, security and connection lifecycle.

There is no fixed checklist for splitting MCP servers. These factors decide the division:

- **Domain and external service boundaries**
  - Group capabilities around one external service or one cohesive domain, such as GitHub, Slack, Google Drive, the local filesystem, or a news archive.
  - In multi-agent setups, each remote server can hold one specialist role.
- **Context window and tool proliferation**
  - One server can expose dozens of tools. Several servers can add thousands to tens of thousands of tokens to the prompt.
  - Too many tool definitions raise cost and hurt tool-selection accuracy.
  - Separate servers let the host register configs and connect lazily, so unused tools stay out of the prompt.
- **Execution environment and transport**
  - Local capabilities run over stdio subprocesses.
  - Distributed capabilities run over streamable HTTP, on other machines, containers, regions or organizations.
  - Each capability can run where it works best, such as database tools near the data and ML workloads on GPUs.
- **Security and credential boundaries**
  - MCP prohibits token passthrough, because of the confused deputy risk. Each server needs its own credentials for each backend service.
  - stdio servers read credentials from the local environment.
  - Remote HTTP servers need OAuth 2.1 with PKCE.
- **Client connection lifecycle**
  - Each client keeps a 1:1 connection with one server.
  - Separate servers allow independent sessions and error handling.
  - Separate servers also allow namespacing. When tool names collide, such as two servers each exposing `read_file`, prefix them as `mcp_{server_id}_read_file`.
