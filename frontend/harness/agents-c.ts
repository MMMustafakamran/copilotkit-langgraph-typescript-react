// CHANGED: agent names the group C guide pages use but no doc step registers. Group file, owned by one builder.
// Graphs: agent/group-c/langgraph.json, served by the LangGraph CLI on port 8164 (never 8000 / 8123).
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

const at = (graphId: string) =>
  new LangGraphAgent({ deploymentUrl: "http://localhost:8164", graphId });

export const harnessAgents: Record<string, LangGraphAgent> = {
};
void at;
