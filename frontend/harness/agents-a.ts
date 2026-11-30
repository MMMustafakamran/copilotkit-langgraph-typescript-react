// CHANGED: agent names the group A guide pages use but no doc step registers. Group file, owned by one builder.
// Graphs: agent/group-a/langgraph.json, served by the LangGraph CLI on port 8162 (never 8000 / 8123).
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

const at = (graphId: string) =>
  new LangGraphAgent({ deploymentUrl: "http://localhost:8162", graphId });

export const harnessAgents: Record<string, LangGraphAgent> = {
};
void at;
