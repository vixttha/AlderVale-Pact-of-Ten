# GameBlueprint — template v0.0.1

A reusable game-design mapping agent foundation. GameBlueprint will help developers visualize player journeys, screen interactions, branching narratives, gameplay rules and relationships between systems. The intended dashboard is engine- and genre-independent, with game-specific records separated from reusable tools.

This initial template contains no game data, dashboard implementation or external service. Begin with [AGENTS.md](AGENTS.md), then [the skill](skills/gameblueprint/SKILL.md), [state](state/records.json) and [handoff](state/HANDOFF.md).

## Composition
- Layer 1: dedicated persistent branch, identity manifest, empty state, check plan and evidence.
- Layer 2: compact agent operating contract.
- Layer 3: portable specialist skill instructions.

Reference: [Branch-Native Agent Infrastructure v0.0.0.3.13](https://github.com/vixttha/BNAI-Branch-native-agent-infrastructure/tree/6a8be841910a2b957907dd969f6ff5c6420dafd1). This is an independently authored application of the architectural ideas, not a copy or installation of BNAI's reference package. No Layer 4 CLI, Layer 5 MCP server, mandatory plugin, runtime or paid service.

Template foundation only; dashboard development, adopter qualification, activation and distribution licensing are separate decisions. No actual game implementation. Do not merge this workspace into game main.
