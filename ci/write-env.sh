#!/usr/bin/env bash
# CI only: writes this repo's env files from the job's secrets (never logged). Called by the
# generated .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
set -eu
[ -n "${OPENAI_API_KEY:-}" ] || echo "::warning::secret OPENAI_API_KEY is not set; the doc agents will fail"
# agent/.env: the quickstart's langgraph.json names it ("env": ".env"); the group configs point at ../.env.
printf 'OPENAI_API_KEY=%s\n' "$OPENAI_API_KEY" > agent/.env
# frontend/.env.local: the doc's own override for the agent URL (harness port, never 8123 / 8000).
printf 'LANGGRAPH_DEPLOYMENT_URL=http://localhost:8161\n' > frontend/.env.local
# The quickstart runtime reads CPK_INTELLIGENCE_API_KEY (written by `copilotkit project select` in the doc).
[ -n "${CPK_INTELLIGENCE_API_KEY:-}" ] || echo "::warning::secret CPK_INTELLIGENCE_API_KEY is not set; the runtime's Intelligence option has no key"
printf 'CPK_INTELLIGENCE_API_KEY=%s\n' "${CPK_INTELLIGENCE_API_KEY:-}" >> frontend/.env.local
# Voice page transcription key (the page names OPENAI_TRANSCRIPTION_API_KEY), same OpenAI key.
printf 'OPENAI_TRANSCRIPTION_API_KEY=%s\n' "$OPENAI_API_KEY" >> frontend/.env.local
# Runtime routes that call OpenAI directly (Open Generative UI, Voice) read OPENAI_API_KEY.
printf 'OPENAI_API_KEY=%s\n' "$OPENAI_API_KEY" >> frontend/.env.local
