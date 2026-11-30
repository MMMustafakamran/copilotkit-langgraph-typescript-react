"use client"; // ADDED: Next route needs a client component
// Doc: multimodal-attachments ("Quick start"), verbatim inside the page wrapper. The page assumes
// "a working CopilotChat" and never registers "my-agent".
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";

export default function Page() {
  return (
    // ADDED: provider for the guide pages' runtime, where "my-agent" is registered
    // (frontend/harness/agents-a.ts, the starter agent on the group A server).
    <CopilotKit runtimeUrl="/api/copilotkit">
      <div style={{ height: "100vh" }}>
        {/* --- Doc --- */}
        <CopilotChat
          agentId="my-agent"
          attachments={{ enabled: true }}
        />
        {/* --- end doc --- */}
      </div>
    </CopilotKit>
  );
}
