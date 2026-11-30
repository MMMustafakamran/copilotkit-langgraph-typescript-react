"use client"; // ADDED: Next route needs a client component
// Doc: prebuilt-components/chat-controls ("Control the open state from your own UI"), verbatim.
// Runs inside the app's root provider (the quickstart's CopilotKitProvider).
import { useState } from "react";
import { CopilotSidebar } from "@copilotkit/react-core/v2";

function Layout() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      <nav>
        <button onClick={() => setChatOpen(true)}>Ask the assistant</button>
      </nav>

      <CopilotSidebar open={chatOpen} onOpenChange={setChatOpen} />
    </>
  );
}

export default Layout; // ADDED: route export
