// ADDED: the demo imports this file, but no Code tab or snippet on the page shows it (taken from the showcase demo the Code tab is built from).
"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";
import { useDeclarativeGenUISuggestions } from "./suggestions";
import { useSalesAnalystContext } from "./sales-context";

export function Chat() {
  useDeclarativeGenUISuggestions();
  useSalesAnalystContext();
  return (
    <CopilotChat agentId="declarative-gen-ui" className="h-full rounded-2xl" />
  );
}
