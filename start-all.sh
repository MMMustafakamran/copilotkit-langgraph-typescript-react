#!/usr/bin/env bash
# CHANGED: starts this harness on its own ports (QA-RULES §4: never 3000/8000; the doc's 8123 is moved too).
#   8161 quickstart agent: agent/langgraph.json (doc command `npx @langchain/langgraph-cli dev --port 8123 --no-browser`)
#   8162-8164 page agents: agent/group-{a,b,c}/langgraph.json, one LangGraph API server per group
#        (each from its own folder, so each keeps its own .langgraph_api/ store)
#   3160 Next.js frontend; Copilot Runtime at /api/copilotkit (LANGGRAPH_DEPLOYMENT_URL in frontend/.env.local, the doc's own override)
# The LangGraph CLI binds localhost (IPv6 ::1 on dual-stack machines): clients use "localhost", never 127.0.0.1.
cd "$(dirname "$0")"
mkdir -p logs
(cd agent && npx @langchain/langgraph-cli dev --port 8161 --no-browser > ../logs/agent-8161.log 2>&1) &
# ── PAGE AGENTS: one LangGraph API server per group (ports 8162-8164)
(cd agent/group-a && npx @langchain/langgraph-cli dev --port 8162 --no-browser > ../../logs/agent-8162.log 2>&1) &  # chat, look and feel, threads, frontend tools
(cd agent/group-b && npx @langchain/langgraph-cli dev --port 8163 --no-browser > ../../logs/agent-8163.log 2>&1) &  # generative UI
(cd agent/group-c && npx @langchain/langgraph-cli dev --port 8164 --no-browser > ../../logs/agent-8164.log 2>&1) &  # shared state, HITL, webmcp, sub-agents, LangGraph pages
# ── END PAGE AGENTS
(cd frontend && npm run dev > ../logs/frontend-3160.log 2>&1) &
wait
