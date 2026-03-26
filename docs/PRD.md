# Daylight Support Assistant — Product Requirements Document

## 1. Product Overview

- **Name**: Daylight Support Assistant
- **Users**: Customers (self-service) + CS Team (efficiency tool)
- **Problem**: Repetitive support questions that already have guide answers. CS agents manually send links to guides, creating repetitive work.
- **Solution**: AI-powered RAG chatbot that ingests 10-15 existing guides and answers customer questions instantly, leveraging AINative-Studio/core backend APIs, ZeroDB, and AI Kit SDK.

### Hackathon MVP Scope
Ingest guides → Build Q&A chat interface → Demo 5-10 common scenarios → Deploy working prototype by EOD.

---

## 2. Core Features

### Feature 1 — Intelligent Content Router (RAG Chat)
- User submits question via chat interface
- System embeds query → semantic search against guide chunks → retrieves top-K relevant passages
- LLM synthesizes answer from retrieved context + provides source link
- **API flow**:
  1. `POST /v1/projects/{id}/embeddings/generate` — embed user query
  2. `POST /v1/projects/{id}/embeddings/search` — semantic search against stored guide chunks
  3. `POST /v1/chat/completions` — LLM generates answer with retrieved context as system prompt
- **AI Kit integration**: `useAIStream` hook for streaming responses, `StreamingMessage` component for display

### Feature 2 — Contextual Recommendations
- Based on user's question context, suggest related guides and accessories
- After answering, display "Related Resources" cards with links
- Categories: Device setup, Ethernet/accessories, App compatibility, Troubleshooting, Sol:OS features

### Feature 3 — Content Ingestion Pipeline
- Upload PDF/text guides via admin interface
- Chunk documents (500-token chunks with 50-token overlap)
- Generate embeddings per chunk
- Store in ZeroDB vectors with metadata (guide title, section, category, source URL)
- **API flow**:
  1. `POST /v1/projects/{id}/files/upload` — store original file in MinIO
  2. Chunk text on backend (custom Next.js API route)
  3. `POST /v1/projects/{id}/embeddings/embed-and-store` — embed + store each chunk
- Reuse: AI Kit `@ainative/ai-kit-tools` ZeroDBTool for data operations

### Feature 4 — Conversation Memory
- Maintain conversation context within a session
- Use AI Kit `UserMemory` + `ZeroDBMemoryStore` for session persistence
- API: Memory operations at `/v1/projects/{id}/memory/*`

### Feature 5 — Analytics Dashboard (Stretch)
- Track most-asked questions, guide hit rates, unanswered queries
- Store query logs in ZeroDB table
- Simple admin view showing top topics

---

## 3. Technical Architecture

```
┌─────────────────────────────────────────────────────┐
│                   FRONTEND (Next.js 15)              │
│  ┌──────────┐  ┌──────────────┐  ┌───────────────┐  │
│  │ Chat UI  │  │ Admin Panel  │  │ Analytics     │  │
│  │ (public) │  │ (guide mgmt) │  │ (stretch)     │  │
│  └────┬─────┘  └──────┬───────┘  └───────┬───────┘  │
│       │               │                  │           │
│  ┌────┴───────────────┴──────────────────┴────────┐  │
│  │           Next.js API Routes (/api/*)           │  │
│  │  • /api/chat  — streaming chat completions      │  │
│  │  • /api/ingest — guide upload + chunking        │  │
│  │  • /api/guides — list/manage guides             │  │
│  │  • /api/search — direct semantic search         │  │
│  └────────────────────┬───────────────────────────┘  │
└───────────────────────┼──────────────────────────────┘
                        │ HTTPS
┌───────────────────────┼──────────────────────────────┐
│          AINative Core API (api.ainative.studio/v1)   │
│  ┌─────────────┐ ┌──────────────┐ ┌───────────────┐  │
│  │ /chat/      │ │ /embeddings/ │ │ /database/    │  │
│  │ completions │ │ generate     │ │ tables/rows   │  │
│  │             │ │ search       │ │ vectors       │  │
│  │             │ │ embed-store  │ │               │  │
│  └─────────────┘ └──────────────┘ └───────────────┘  │
│  ┌─────────────┐ ┌──────────────┐ ┌───────────────┐  │
│  │ /files/     │ │ /memory/     │ │ /auth/        │  │
│  │ upload      │ │ store/search │ │ login/keys    │  │
│  └─────────────┘ └──────────────┘ └───────────────┘  │
└──────────────────────────────────────────────────────┘
```

---

## 4. AI Kit Packages Used

| Package | Usage |
|---------|-------|
| `@ainative/ai-kit-core` | AIStream, AgentExecutor, UserMemory, ZeroDBMemoryStore, TokenCounter |
| `@ainative/ai-kit` (React) | `useAIStream`, `StreamingMessage`, `MarkdownRenderer`, `CodeBlock` |
| `@ainative/ai-kit-nextjs` | `createStreamingRoute`, `createSSEStream` for API routes |
| `@ainative/ai-kit-safety` | `PromptInjectionDetector`, `ContentModerator` on incoming queries |
| `@ainative/ai-kit-tools` | `ZeroDBTool` for natural language DB queries |
| `@ainative/ai-kit-zerodb` | `ZeroDBClient`, `QueryBuilder` for direct DB operations |
| `@ainative/ai-kit-observability` | Token counting, cost tracking per conversation |

---

## 5. Success Metrics

| Metric | Target |
|--------|--------|
| Deflection Rate | 30%+ of common questions answered without agent |
| Response Accuracy | Answers reference correct guide content in 90%+ of demo scenarios |
| Response Time | < 3 seconds for first token, < 10 seconds for full response |
| Customer Satisfaction | 4+ stars on self-service experience |
| Hackathon Demo | 5-10 scenarios working end-to-end |

---

## 6. Out of Scope (Hackathon)

- Live website integration (widget embed)
- Real-time ticket deflection from support platform
- Multi-language support
- Advanced personalization / user profiles
- Production auth (demo uses API key)

---

## 7. Demo Scenarios

1. "How do I set up my Daylight Computer for the first time?"
2. "How do I reset my DC-1?"
3. "What Ethernet adapters does Daylight recommend?"
4. "Can I use my Daylight outdoors?"
5. "How do I install apps on Sol:OS?"
6. "My screen is flickering, what should I do?"
7. "What accessories do you recommend for travel?"
8. "How do I connect to WiFi?"
9. "Is Sol:OS compatible with [specific app]?"
10. "How do I update my device firmware?"
