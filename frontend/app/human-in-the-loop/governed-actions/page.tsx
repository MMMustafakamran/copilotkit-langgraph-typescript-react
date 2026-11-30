"use client"; // CHANGED
// CHANGED: the doc shows no page, provider or agent. The page's components (governed.tsx) under a
// provider whose agent binds frontend tools: the frontend-tools.ts graph that the HITL overview (linked
// from this page) shows under "Wire CopilotKit state + tools into your graph". The quickstart's agent
// binds no frontend tools, so useHumanInTheLoop needs that wiring.
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";
import { GovernedActionApproval, GovernedActionTool } from "./governed";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="governed-actions">
      <GovernedActionApproval />
      <GovernedActionTool />
      <div style={{ height: "100vh" }}>
        <CopilotChat />
      </div>
    </CopilotKit>
  );
}
