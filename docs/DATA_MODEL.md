# Daylight Support Assistant — Data Model

## 1. ZeroDB Tables

### Table: `guides` — Ingested support guides

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | string (UUID) | PK | Unique identifier |
| `title` | string | NOT NULL | Guide title |
| `description` | string | — | Guide description |
| `category` | string | NOT NULL | `device_setup` \| `ethernet` \| `apps` \| `troubleshooting` \| `solos` |
| `source_url` | string | — | Link to original guide |
| `file_key` | string | — | MinIO file reference |
| `content_type` | string | — | `pdf` \| `txt` \| `md` |
| `status` | string | — | `processing` \| `ready` \| `error` |
| `chunk_count` | number | default 0 | Number of chunks created |
| `metadata` | json | — | Flexible extra data |
| `created_at` | date | — | Creation timestamp |
| `updated_at` | date | — | Last update timestamp |

**Indexes**: `idx_guides_category (category)`, `idx_guides_status (status)`

---

### Table: `guide_chunks` — Chunked guide content for RAG

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | string (UUID) | PK | Unique identifier |
| `guide_id` | string | FK → guides.id, NOT NULL | Parent guide |
| `chunk_index` | number | NOT NULL | Order within guide |
| `content` | string | NOT NULL | Chunk text (~500 tokens) |
| `section_title` | string | — | Heading/section this chunk belongs to |
| `metadata` | json | — | `{ page_number, char_start, char_end }` |
| `created_at` | date | — | Creation timestamp |

**Indexes**: `idx_chunks_guide_id (guide_id)`, `idx_chunks_guide_index (guide_id, chunk_index)`

---

### Vector Collection: `guide_embeddings` — Embeddings for semantic search

| Field | Type | Description |
|-------|------|-------------|
| `namespace` | string | `"guide_chunks"` |
| `vector_embedding` | float[] | 1536 dimensions (OpenAI text-embedding-3-small) |
| `metadata.chunk_id` | string | FK → guide_chunks.id |
| `metadata.guide_id` | string | FK → guides.id |
| `metadata.guide_title` | string | Guide title for display |
| `metadata.category` | string | Guide category |
| `metadata.section_title` | string | Section heading |
| `metadata.content_preview` | string | First 200 chars |
| `document` | string | Full chunk text |
| `source` | string | Guide title |

---

### Table: `conversations` — Chat sessions

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | string (UUID) | PK | Unique identifier |
| `session_id` | string | NOT NULL | Browser session ID |
| `started_at` | date | — | Session start time |
| `last_message_at` | date | — | Last message timestamp |
| `message_count` | number | default 0 | Total messages |
| `metadata` | json | — | `{ user_agent, ip_hash }` |

**Indexes**: `idx_conversations_session (session_id)`, `idx_conversations_last_msg (last_message_at)`

---

### Table: `messages` — Individual chat messages

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | string (UUID) | PK | Unique identifier |
| `conversation_id` | string | FK → conversations.id, NOT NULL | Parent conversation |
| `role` | string | — | `user` \| `assistant` \| `system` |
| `content` | string | NOT NULL | Message content |
| `sources` | json | — | `[{ guide_id, chunk_id, guide_title, section, relevance_score }]` |
| `token_count` | number | — | Token usage |
| `latency_ms` | number | — | Response time |
| `feedback` | string | — | `positive` \| `negative` \| `null` |
| `created_at` | date | — | Creation timestamp |

**Indexes**: `idx_messages_conversation (conversation_id)`, `idx_messages_feedback (feedback)`, `idx_messages_created (created_at)`

---

### Table: `query_logs` — Analytics tracking (stretch)

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | string (UUID) | PK | Unique identifier |
| `query_text` | string | — | User query |
| `matched_category` | string | — | Best matching category |
| `matched_guide_ids` | json | — | Array of guide IDs |
| `had_answer` | boolean | — | Whether an answer was provided |
| `feedback` | string | — | User feedback |
| `created_at` | date | — | Creation timestamp |

**Indexes**: `idx_logs_category (matched_category)`, `idx_logs_created (created_at)`

---

## 2. ZeroDB API Mapping

| Operation | AINative API Endpoint | AI Kit Method |
|-----------|----------------------|---------------|
| Create table | `POST /v1/projects/{id}/database/tables` | `ZeroDBClient.createTable()` |
| Insert row | `POST /v1/projects/{id}/database/tables/{name}/rows` | `client.insert(table, data)` |
| Query rows | `GET /v1/projects/{id}/database/tables/{name}/rows` | `client.select(table, options)` / `client.query(table).where().all()` |
| Update row | `PUT /v1/projects/{id}/database/tables/{name}/rows/{id}` | `client.update(table, data, options)` |
| Delete row | `DELETE /v1/projects/{id}/database/tables/{name}/rows/{id}` | `client.delete(table, options)` |
| Store embedding | `POST /v1/projects/{id}/embeddings/embed-and-store` | Direct API call |
| Semantic search | `POST /v1/projects/{id}/embeddings/search` | Direct API call |
| Upload file | `POST /v1/projects/{id}/files/upload` | Direct API call |
