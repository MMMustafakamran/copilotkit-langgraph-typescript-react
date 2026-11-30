"use client";
// Doc: generative-ui/components/standard-catalog "Drop components" (appUI with standardUI.omit), verbatim.
// ADDED: provider + chat on components-agent (passes the run's tools and context to its model).
// CHANGED: runtimeUrl "/api/copilotkit-components", the Components pages' runtime (doc: "/api/copilotkit").
import { CopilotKitProvider, CopilotChat } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
import { createGenerativeUI, standardUI } from "@copilotkit/react-core/v2/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI.omit(["Map", "Video", "HtmlView"])],
  components: {},
});

export default function Page() {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit-components" generativeUI={{ ui: appUI }}>
      <div style={{ height: "100vh" }}><CopilotChat agentId="components-agent" /></div>
    </CopilotKitProvider>
  );
}
