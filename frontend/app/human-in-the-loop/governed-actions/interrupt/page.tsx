"use client"; // CHANGED
// CHANGED: the page's useInterrupt path (GovernedActionApproval from governed.tsx, verbatim) under a
// provider whose agent pauses with interrupt({ action }). The page gives that agent only in Python;
// agent/src/showcase/governed-actions-interrupt.ts is an ADDED TypeScript stand-in.
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";
import { GovernedActionApproval } from "../governed";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="governed-actions-interrupt">
      <GovernedActionApproval />
      <div style={{ height: "100vh" }}>
        <CopilotChat />
      </div>
    </CopilotKit>
  );
}
