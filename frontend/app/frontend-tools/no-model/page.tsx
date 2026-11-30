"use client";

// ADDED: variant route for "Call a frontend tool from a node with no model". The page says that graph
// calls "the change_background tool that the frontend above registers": this is the frontend above
// (../page.tsx, verbatim) with the agent name changed to the no-model graph
// (agent/src/showcase/frontend-tools-no-model.ts).
import React, { useState } from "react";
import {
  CopilotKit,
  CopilotSidebar,
  useFrontendTool,
} from "@copilotkit/react-core/v2";
import { z } from "zod";
import { Background, DEFAULT_BACKGROUND } from "../background";
import { useFrontendToolsSuggestions } from "../suggestions";

function Chat() {
  const [background, setBackground] = useState<string>(DEFAULT_BACKGROUND);

  useFrontendTool({
    name: "change_background",
    description:
      "Change the page background. Accepts any valid CSS background value — colors, linear or radial gradients, etc.",
    parameters: z.object({
      background: z
        .string()
        .describe("The CSS background value. Prefer gradients."),
    }),
    handler: async ({ background }) => {
      setBackground(background);
      return { status: "success" };
    },
  });

  useFrontendToolsSuggestions();

  return (
    <Background background={background}>
      <CopilotSidebar agentId="frontend_tools_no_model" defaultOpen /> {/* CHANGED: agent "frontend_tools" -> the no-model graph */}
    </Background>
  );
}

export default function FrontendToolsNoModelDemo() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="frontend_tools_no_model"> {/* CHANGED: agent name */}
      <Chat />
    </CopilotKit>
  );
}
