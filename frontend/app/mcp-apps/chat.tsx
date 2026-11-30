// ADDED: the demo imports this file, but no Code tab or snippet on the page shows it (taken from the showcase demo the Code tab is built from).
"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";
import { useMcpAppsSuggestions } from "./suggestions";

export function Chat() {
  useMcpAppsSuggestions();
  return <CopilotChat agentId="mcp-apps" className="h-full rounded-2xl" />;
}
