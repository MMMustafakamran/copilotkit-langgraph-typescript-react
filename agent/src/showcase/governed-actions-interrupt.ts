// ADDED: the Governed Actions page gives the agent for its useInterrupt path only in Python
// (agent.py, LangGraph Python `send_email` tool calling interrupt({"action": action})). This file is a
// TypeScript stand-in written for the harness: the page's send_email tool on the graph shape of the
// useInterrupt page's interrupt-agent.ts, so the page's GovernedActionApproval card can be tried.
import { createHash } from "node:crypto";
import { z } from "zod";
import type { RunnableConfig } from "@langchain/core/runnables";
import { tool } from "@langchain/core/tools";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import type { AIMessage } from "@langchain/core/messages";
import { SystemMessage } from "@langchain/core/messages";
import { Annotation, START, StateGraph, interrupt } from "@langchain/langgraph";
import { ChatOpenAI } from "@langchain/openai";
import {
  convertActionsToDynamicStructuredTools,
  CopilotKitStateAnnotation,
} from "@copilotkit/sdk-js/langgraph";

const AgentStateAnnotation = Annotation.Root({
  ...CopilotKitStateAnnotation.spec,
});
type AgentState = typeof AgentStateAnnotation.State;

const sendEmail = tool(
  async ({ to, subject, body }: { to: string; subject: string; body: string }) => {
    const args = { to, subject, body };
    const action = {
      // Derive the id from the arguments: LangGraph runs the tool again on resume.
      id: createHash("sha256").update(JSON.stringify(args, Object.keys(args).sort())).digest("hex").slice(0, 16),
      summary: `Send an email to ${to}`,
      tool: "send_email",
      reference: "policy:outbound-email",
      verdict: "require_approval",
      arguments: args,
    };
    const response = interrupt({ action }) as Record<string, unknown> | undefined;
    if (
      response &&
      typeof response === "object" &&
      response.approved &&
      response.actionId === action.id &&
      response.reference === action.reference
    ) {
      return `Email sent to ${to}.`; // no real email client in the harness
    }
    return "The user did not approve this action. The email was not sent.";
  },
  {
    name: "send_email",
    description: "Send an email. The user must approve it first.",
    schema: z.object({ to: z.string(), subject: z.string(), body: z.string() }),
  },
);
const tools = [sendEmail];

async function chatNode(state: AgentState, config: RunnableConfig) {
  const model = new ChatOpenAI({ modelKwargs: { reasoning_effort: "none" }, model: "gpt-6-luna" });
  const modelWithTools = model.bindTools([
    ...convertActionsToDynamicStructuredTools(state.copilotkit?.actions ?? []),
    ...tools,
  ]);
  const response = await modelWithTools.invoke(
    [new SystemMessage({ content: "You are a helpful assistant. Use send_email to send emails." }), ...state.messages],
    config,
  );
  return { messages: response };
}

function shouldContinue({ messages, copilotkit }: AgentState) {
  const lastMessage = messages[messages.length - 1] as AIMessage;
  if (lastMessage.tool_calls?.length) {
    const actions = copilotkit?.actions;
    const toolCallName = lastMessage.tool_calls[0].name;
    if (!actions || actions.every((action) => action.name !== toolCallName)) {
      return "tool_node";
    }
  }
  return "__end__";
}

export const graph = new StateGraph(AgentStateAnnotation)
  .addNode("chat_node", chatNode)
  .addNode("tool_node", new ToolNode(tools))
  .addEdge(START, "chat_node")
  .addEdge("tool_node", "chat_node")
  .addConditionalEdges("chat_node", shouldContinue as any)
  .compile();
