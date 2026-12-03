---
name: agent-behavior-graph
description: Design or review a LocalSber agent workflow with branching, bounded retries, handoffs, escalation, or recovery in Mermaid.
---

# Map agent decisions

Use a Mermaid `stateDiagram-v2` for workflows that need branches or recovery. Define the input, observable outcome at each transition, and conditions for verified completion, handoff, and escalation. For decisions, use distinct guards and one fallback. For each loop, identify the time or attempt budget, how it changes, and the exit when exhausted. Carry the original budget and operation ID across resumes.

When a write may have succeeded despite a timeout, add a read-back state before any retry. A handoff records its owner and residual work. Escalation ends the current run until new input arrives. Keep deployment environments and task permissions consistent with LocalSber setup.

Run the bundled structural check on a flat Mermaid state diagram:

```bash
python3 .agents/skills/agent-behavior-graph/scripts/graph_check.py path/to/process.md
```

Manually check guard meaning, retry counters, and whether the claimed outcome is observable. The checker handles flat state diagrams. Render the diagram separately when visual layout matters.

The bundled checker and its tests come from [AI Learning](https://github.com/mbk-dev/ai-learning/tree/cae14d5/skills/agent-behavior-graph) under the [MIT license](LICENSE).
