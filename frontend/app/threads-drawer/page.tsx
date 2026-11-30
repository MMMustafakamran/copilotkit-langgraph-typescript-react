import {
  CopilotKitProvider,
  CopilotChatConfigurationProvider,
  CopilotChat,
  CopilotThreadsDrawer,
} from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";

export default function Page() {
  // CHANGED: doc runtimeUrl is "/api/copilotkit" (the reader's quickstart runtime, with Intelligence).
  // The harness's /api/copilotkit runs without Intelligence, so this points at the quickstart route
  // with Intelligence on its own path (app/api/copilotkit-intelligence).
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit-intelligence">
      <CopilotChatConfigurationProvider>
        <div style={{ display: "flex", height: "100dvh" }}>
          <CopilotThreadsDrawer />
          <CopilotChat />
        </div>
      </CopilotChatConfigurationProvider>
    </CopilotKitProvider>
  );
}
