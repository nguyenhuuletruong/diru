
# Learning objectives

- What is the agent loop?
- What are the key components of an agent?
- What are the open problems in agent training and evaluation?

## 1. What is the agent loop?

### Original version

```mermaid
flowchart LR
  T([Task]) --> Think
  subgraph Loop[Agent loop]
    Think["Think<br/>Plan next step"] --> Act["Act<br/>Call a tool"]
    Act --> Env[("Environment<br/>APIs, tools, files")]
    Env --> Observe["Observe<br/>Read result"]
    Observe -->|repeat| Think
  end
  Think -->|goal reached| Done([Final answer])
  classDef think fill:#EEEDFE,stroke:#534AB7,color:#3C3489
  classDef act fill:#FAECE7,stroke:#993C1D,color:#712B13
  classDef obs fill:#E1F5EE,stroke:#0F6E56,color:#085041
  classDef neutral fill:#EFEFEF,stroke:#5E5E5E,color:#444444
  class Think think
  class Act act
  class Observe obs
  class T,Env,Done neutral
  style Loop fill:none,stroke:#878787,stroke-dasharray:5 4
```

### Extended version
```mermaid
flowchart LR
  Start([User task]) --> Prep
  subgraph Loop[Agent loop]
    Prep["1. Prepare context<br/>Task, instructions, memory, history"] --> Reason
    Reason["2. Reason<br/>Call the LLM"] --> Q{"Tool calls<br/>requested?"}
    Q -->|yes| Act["3. Act<br/>Runtime runs tools"]
    Act --> Observe["4. Observe<br/>Append results or errors"]
    Observe --> Limit{"Safety limit<br/>reached?"}
    Limit -->|"no: 5. repeat"| Prep
  end
  Q -->|no| Final([Final response])
  Limit -->|"yes: max_steps"| Stop([Forced stop])
  classDef ctx fill:#E1F5EE,stroke:#0F6E56,color:#085041
  classDef llm fill:#EEEDFE,stroke:#534AB7,color:#3C3489
  classDef act fill:#FAECE7,stroke:#993C1D,color:#712B13
  classDef neutral fill:#EFEFEF,stroke:#5E5E5E,color:#444444
  class Prep,Observe ctx
  class Reason llm
  class Act act
  class Start,Q,Limit,Final,Stop neutral
  style Loop fill:none,stroke:#878787,stroke-dasharray:5 4
```

```mermaid
sequenceDiagram
    participant U as User
    participant AR as Agent Runtime
    participant LLM as LLM
    participant MCP as MCP Server
    participant API as Backend (API)

    AR->>AR: Load System Prompt + skill index<br/>(name & description)
    AR->>MCP: 1a. initialize
    MCP-->>AR: 1b. Server capabilities
    AR->>MCP: 1c. tools/list
    MCP-->>AR: 1d. Tool definitions (JSON Schema)

    U->>AR: 2. Send user prompt

    loop Agent loop (until LLM returns a final answer)
        AR->>LLM: 3. System Prompt + skill index<br/>+ tool definitions + history

        alt LLM requests a tool or skill
            LLM-->>AR: 4. Tool call (JSON)

            alt Skill request
                AR->>AR: 5. Load full SKILL.md on demand
            else MCP tool
                AR->>MCP: 5. tools/call
                rect rgb(45, 45, 45)
                    Note over MCP,API: Backend Execution (HTTP / REST)
                    MCP->>API: 6. HTTP Request
                    API-->>MCP: 7. HTTP Response (JSON)
                end
                MCP-->>AR: 8. Tool result
            end

            Note over AR: Append result to history
        else LLM produces final answer
            LLM-->>AR: 9. Final answer
        end
    end

    AR-->>U: 10. Return final response
```

%%
Here is your refined note:
%%

How does the agent loop work? (_Think–Act–Observe_ cycle)

1. **Step 1: Prepare the context.** The agent collects the user prompt, the system prompt, the conversation history, the memory, and the tool definitions (the list of tools the LLM may call).
2. **Step 2: Reason and plan.** The agent sends the context from Step 1 to the LLM. The LLM evaluates it and decides whether it has enough information to answer directly or needs to call a tool.
3. **Step 3: Act.** Based on the decision in Step 2, the LLM either:
    1. Gives a direct answer, which ends the loop, or
    2. Requests one or more tool calls. Your code runs the tools and captures the results.
4. **Step 4: Observe.** The agent adds the tool results to the conversation history, so the LLM can see what happened.
5. **Step 5: Repeat.** The agent sends the updated context back to the LLM at Step 2, and the loop starts again. It stops when the LLM gives a final answer or when a limit is reached, such as a maximum number of steps.

Notes:

- Steps 2 and 3 happen in one LLM call. The LLM reasons and decides in the same response.
- The LLM never runs tools itself. It only requests them, and your code executes them.
- If a tool fails, return the error as the result so the LLM can retry or change its plan.

%%
Your English is clear. A few small fixes: "LLL" should be "LLM," "base on" should be "based on," and "Here is my understand" should be "Here is my understanding." Well done.
%%

> [!QUESTION] how do agents work together?
> If we have many agents, who decides which agent is called: an LLM, a fixed rule, or another agent? And what are the trade-offs?

## 2. Anatomy of the AI Agent

### CS 329Z version

```mermaid
flowchart LR
  User([User task]) --> LLM
  subgraph Agent[AI agent]
    LLM["LLM core<br/>Understands and generates"]
    Plan["Planning and reasoning<br/>Break task into steps"]
    Mem[("Memory<br/>Context, history, state")]
    Tools["Tools<br/>Browser, code, files"]
    LLM <-->|think| Plan
    LLM <-->|read, write| Mem
    LLM -->|choose tool| Tools
  end
  Tools -->|act| Env[("Environment<br/>Web, systems, files")]
  Env -->|observe| LLM
  classDef llm fill:#EEEDFE,stroke:#534AB7,color:#3C3489
  classDef mem fill:#E1F5EE,stroke:#0F6E56,color:#085041
  classDef tool fill:#FAECE7,stroke:#993C1D,color:#712B13
  classDef neutral fill:#EFEFEF,stroke:#5E5E5E,color:#444444
  class LLM,Plan llm
  class Mem mem
  class Tools tool
  class User,Env neutral
  style Agent fill:none,stroke:#878787,stroke-dasharray:5 4
```

### Extended version

```mermaid
flowchart LR
    User([User goal])
    Answer([Final response])

    subgraph Support["Supporting layers"]
        Inst["Instructions<br/>System prompts, rules"]
        Ctx["Context engineering<br/>Compaction, filtering"]
        Guard["Middleware<br/>Guardrails, HITL, tracing"]
    end

    subgraph Agent["AI agent core"]
        Orch["Orchestration layer<br/>Agent loop"]
        Model["Model<br/>Reasoning engine"]
        Tools["Tools<br/>Action capability"]
        Mem["Memory<br/>Context and persistence"]
        ST[("Short-term<br/>Session history")]
        LT[("Long-term<br/>User memories, preferences<br/>across sessions")]
    end

    subgraph Env["Environment"]
        Ext["External systems<br/>APIs, databases, files, web"]
        KB[("Knowledge base (RAG)<br/>External documents, Vector DB")]
    end

    User --> Orch
    Inst -->|rules| Orch
    Ctx -->|curates context| Orch

    Orch -->|prompt + context| Model
    Model -->|tool call / answer| Orch
    Orch -->|execute| Tools
    Tools -->|observation| Orch
    Orch <-->|read, write| Mem
    Mem --- ST
    Mem --- LT
    Tools -->|action| Ext
    Ext -->|result / error| Tools
    Tools <-->|query / retrieved chunks| KB

    Guard -.->|tracing| Orch
    Guard -.->|guardrails, PII| Model
    Guard -.->|HITL, validation| Tools

    Orch -->|when done| Answer

    classDef orch fill:#E6F1FB,stroke:#185FA5,color:#0C447C
    classDef model fill:#EEEDFE,stroke:#534AB7,color:#3C3489
    classDef tool fill:#FAECE7,stroke:#993C1D,color:#712B13
    classDef mem fill:#E1F5EE,stroke:#0F6E56,color:#085041
    classDef kb fill:#EAF3DE,stroke:#3B6D11,color:#27500A
    classDef env fill:#F1EFE8,stroke:#5F5E5A,color:#444441
    classDef prod fill:#FAEEDA,stroke:#854F0B,color:#633806
    classDef neutral fill:#EFEFEF,stroke:#5E5E5E,color:#444444

    class Orch orch
    class Model model
    class Tools tool
    class Mem,ST,LT mem
    class KB kb
    class Ext env
    class Inst,Ctx,Guard prod
    class User,Answer neutral

    style Agent fill:none,stroke:#878787,stroke-dasharray:5 4
    style Env fill:none,stroke:#3B6D11,stroke-dasharray:5 4
    style Support fill:none,stroke:#BA7517,stroke-dasharray:5 4
```

## 3. The agent problems

### Original version

```mermaid
flowchart LR
  Root(["Open problems<br/>in AI agents"])
  Root --> Rel["Reliability vs capability"]
  Root --> Eval["Evaluation"]
  Root --> Train["Training"]
  Root --> Safe["Safety and privacy"]
  Root --> Collab["Collaboration"]
  Rel --> R1(["Strong on benchmarks"])
  Rel --> R2(["Fragile in the real world"])
  Eval --> E1(["Misleading metrics"])
  Eval --> E2(["Need consistency, robustness"])
  Train --> T1(["Sparse reward signals"])
  Train --> T2(["Long horizons, costly rollouts"])
  Safe --> S1(["Weak access control"])
  Safe --> S2(["Unintended actions, cheating"])
  Collab --> C1(["Unclear user intent"])
  Collab --> C2(["Assumes instead of asking"])
  classDef rel fill:#EEEDFE,stroke:#534AB7,color:#3C3489
  classDef eval fill:#E6F1FB,stroke:#185FA5,color:#0C447C
  classDef train fill:#E1F5EE,stroke:#0F6E56,color:#085041
  classDef safe fill:#FAECE7,stroke:#993C1D,color:#712B13
  classDef collab fill:#FAEEDA,stroke:#854F0B,color:#633806
  classDef neutral fill:#EFEFEF,stroke:#5E5E5E,color:#444444
  class Root neutral
  class Rel,R1,R2 rel
  class Eval,E1,E2 eval
  class Train,T1,T2 train
  class Safe,S1,S2 safe
  class Collab,C1,C2 collab
```

### Extended version

```mermaid
flowchart LR
  Root(["Open problems<br/>in AI agents"])
  subgraph TG[Agent training]
    T1["Task-specific RL<br/>Hard reward design"]
    T2["Reward hacking<br/>Proxy gets over-optimized"]
    T3["Sparse rewards<br/>Weak credit assignment"]
    T4["Behavioral misalignment<br/>Alignment faking, sycophancy"]
    T5["Instability and forgetting<br/>High variance, costly RL"]
    T6["Weak-to-strong<br/>Strong model copies errors"]
  end
  subgraph EG[Agent evaluation]
    E1["Nondeterminism<br/>Must grade whole trajectory"]
    E2["Old metrics fall short<br/>Outputs are heterogeneous"]
    E3["Multi-agent emergence<br/>Cascading, unpredictable failures"]
    E4["LLM-as-a-judge<br/>Biased and costly"]
    E5["Benchmark gaps<br/>Contamination, not real tasks"]
    E6["Operations<br/>Extraction, labels, drift"]
  end
  Root --> TG
  Root --> EG
  classDef train fill:#EEEDFE,stroke:#534AB7,color:#3C3489
  classDef eval fill:#E1F5EE,stroke:#0F6E56,color:#085041
  classDef neutral fill:#EFEFEF,stroke:#5E5E5E,color:#444444
  class Root neutral
  class T1,T2,T3,T4,T5,T6 train
  class E1,E2,E3,E4,E5,E6 eval
  style TG fill:none,stroke:#534AB7,stroke-dasharray:5 4
  style EG fill:none,stroke:#0F6E56,stroke-dasharray:5 4
```

The key components of an AI agent are:
- Reasoning
- Memory
- LLM Core
- Tools
- Tool action
- Environment

## References

- [Lecture 1 slides, Stanford CS 329Z](https://web.stanford.edu/class/cs329z/slides/lecture01.pdf)



%%![[lecture01.pdf]]%%


Cảm ơn bạn đã dành thời gian đọc hết. Nếu bạn 