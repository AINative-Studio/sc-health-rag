# Santa Cruz County HHS RAG Assistant

AI-powered chatbot for Santa Cruz County Health & Human Services. Helps residents, caseworkers, and community members find information about county programs including Medi-Cal, CalFresh, CalWORKs, IHSS, Adult Protective Services, and Child Welfare.

Built with [AINative Studio](https://ainative.studio) and [ZeroDB](https://zerodb.ai) for vector search and embeddings.

## Architecture

```
User → Chat UI (Next.js) → /api/chat
                              ├─ Semantic search (ZeroDB vectors)
                              ├─ Keyword search (fallback)
                              └─ LLM completion (Claude via AINative)
                                   ↓
                              Streaming response with source citations
```

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS 4
- **RAG Pipeline**: Document chunking → BAAI/bge embeddings → ZeroDB vector search → Claude chat completion
- **Streaming**: Server-Sent Events (SSE) for real-time token streaming

## Quick Start

```bash
# Install dependencies
npm install

# Run in demo mode (no API key required)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the app loads sample HHS program guides automatically.

## With AINative API (Full RAG)

```bash
# Copy environment template
cp .env.local.example .env.local

# Edit with your AINative Studio credentials
# Get keys from https://ainative.studio

# Start the app
npm run dev

# Scrape SC County HHS website to populate knowledge base
npm run scrape

# Or with options:
node scripts/scrape-hhs.mjs --max-pages 20 --base-url https://www.santacruzhumanservices.org
```

## Features

- **Chat Interface** — Conversational Q&A with streaming responses
- **RAG Pipeline** — Retrieval-augmented generation with source citations
- **Semantic Search** — Vector embeddings via ZeroDB for accurate retrieval
- **Keyword Fallback** — Works without API keys using intelligent keyword matching
- **Web Scraper** — Crawls SC County HHS website to populate knowledge base
- **Admin Panel** — Upload guides, view library, track analytics at `/admin`
- **Feedback** — Thumbs up/down on responses for quality tracking
- **Safety** — Prompt injection detection and input sanitization

## Project Structure

```
src/
├── app/
│   ├── api/           # API routes (chat, ingest, search, guides, feedback)
│   ├── admin/         # Admin panel pages
│   ├── page.tsx       # Chat interface
│   └── layout.tsx     # Root layout
├── components/
│   ├── chat/          # ChatContainer, MessageBubble, ChatInput, SourceCard
│   ├── layout/        # Header, Footer
│   └── shared/        # Badge, Toast, LoadingSpinner
├── lib/
│   ├── api.ts         # AINative API client
│   ├── chunker.ts     # Document chunking (500 tokens, 50 overlap)
│   ├── constants.ts   # System prompt, suggested questions
│   ├── safety.ts      # Injection detection
│   ├── sample-guides.ts # Demo HHS program guides
│   └── store.ts       # In-memory storage + keyword search
├── types/
│   └── index.ts       # TypeScript interfaces
scripts/
└── scrape-hhs.mjs    # Web scraper for SC County HHS site
```

## HHS Programs Covered

| Program | Description |
|---------|-------------|
| **Medi-Cal** | Health coverage (California Medicaid) |
| **CalFresh** | Food assistance (SNAP/Food Stamps) |
| **CalWORKs** | Cash assistance for families with children |
| **General Assistance** | Cash aid for single adults |
| **IHSS** | In-Home Supportive Services for seniors/disabled |
| **Adult Protective Services** | Elder and dependent adult abuse reporting |
| **Child Welfare** | Child abuse reporting and family services |

## License

MIT

## Disclaimer

This is a technical proof-of-concept. Information provided by this chatbot is for general guidance only and is not legal, medical, or financial advice. For official eligibility determinations, contact Santa Cruz County HHS at (831) 454-4100.
