# Daylight Support Assistant — Frontend PRD

## 1. Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS 4 + shadcn/ui components
- **State**: React hooks + AI Kit `useAIStream`
- **Streaming**: Server-Sent Events via `@ainative/ai-kit-nextjs`
- **Markdown**: `@ainative/ai-kit` MarkdownRenderer
- **Icons**: Lucide React
- **Fonts**: Inter (body) + JetBrains Mono (code)
- **Deployment**: Vercel

---

## 2. Pages & Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Landing/Chat | Main chat interface — hero + chat widget |
| `/admin` | Admin Dashboard | Guide management + upload interface |
| `/admin/upload` | Guide Upload | Drag-and-drop guide ingestion |
| `/admin/guides` | Guide Library | List all ingested guides with status |
| `/admin/analytics` | Analytics (stretch) | Query logs, top topics, guide hit rates |

---

## 3. Component Architecture

### Layout Components
- `AppShell` — Full-page layout with sidebar navigation (admin) or clean layout (public)
- `Header` — Daylight branding, nav links, theme toggle (light theme = Daylight brand)
- `Footer` — Minimal footer with links

### Chat Components
- `ChatContainer` — Full chat interface wrapper with messages + input
- `MessageBubble` — Individual message (user vs. assistant styling)
- `AssistantMessage` — Streaming response with MarkdownRenderer, source citations, related resources
- `UserMessage` — User input display
- `ChatInput` — Text input with send button, loading state, suggested questions
- `SuggestedQuestions` — Pill-style buttons for common questions
- `SourceCard` — Citation card showing guide title, section, relevance score, link
- `RelatedResources` — Grid of related guide/accessory recommendation cards
- `StreamingIndicator` — Typing/thinking animation during streaming
- `FeedbackButtons` — Thumbs up/down on each response

### Admin Components
- `GuideUploader` — Drag-and-drop file upload with progress bar (PDF, TXT, MD)
- `GuideList` — Table of ingested guides with status, chunk count, last updated
- `GuideDetail` — View guide content, chunks, metadata, edit categories
- `AnalyticsCards` — Stat cards (total queries, avg response time, top topics)
- `TopQuestionsChart` — Bar chart of most-asked question categories

### Shared Components
- `Badge` — Category badges (Setup, Troubleshooting, Accessories, etc.)
- `LoadingSpinner` — Consistent loading state
- `EmptyState` — Empty state illustrations
- `Toast` — Notification toasts for actions

---

## 4. Detailed UI Specifications

### Chat Page (`/`)
- Full-viewport height, centered max-width container (720px)
- **Top**: Daylight logo + "Support Assistant" title + subtitle "Ask me anything about your Daylight device"
- **Center (empty state)**: 4-6 suggested question pills in a 2-column grid
- **Center (active)**: Scrollable message list with auto-scroll to bottom
- **Bottom**: Fixed input bar with text input + send icon button
- **Assistant messages**: Left-aligned, light gray background, includes:
  - Streaming markdown text
  - Source citations as collapsible cards below the answer
  - "Related Resources" section with 2-3 clickable guide cards
  - Feedback thumbs up/down buttons
- **User messages**: Right-aligned, brand-colored background, white text
- **Mobile**: Full-width, input bar sticks to bottom, messages fill viewport

### Admin Upload Page (`/admin/upload`)
- Large drag-and-drop zone (dashed border, icon, "Drop your guides here")
- Accepts PDF, TXT, MD files
- Upload progress bar per file
- After upload: shows processing status (chunking → embedding → ready)
- Category selector dropdown (Device setup, Ethernet, Apps, Troubleshooting, Sol:OS)
- Metadata fields: Guide title, description, source URL (optional)

### Admin Guide Library (`/admin/guides`)
- Table with columns: Title, Category, Chunks, Status, Last Updated, Actions
- Status badges: Processing (yellow), Ready (green), Error (red)
- Row actions: View, Re-process, Delete
- Search/filter by category
- Bulk actions toolbar

---

## 5. Design System

| Token | Value | Usage |
|-------|-------|-------|
| Primary color | `#F5A623` (amber/orange) | Daylight brand warm tones |
| Background | `#FAFAF5` (warm white) | Evokes Daylight e-ink aesthetic |
| Text | `#1A1A1A` (dark gray) | Primary text color |
| Accent | `#4A90D9` (soft blue) | Links, interactive elements |
| Border radius (cards) | `12px` | Card components |
| Border radius (buttons) | `8px` | Button components |
| Border radius (inputs) | `24px` | Input fields |
| Shadows | `0 2px 8px rgba(0,0,0,0.06)` | Subtle warm shadows |
| Design approach | Light-first | Optimized for Daylight reflective display |

---

## 6. Responsive Breakpoints

| Breakpoint | Width | Behavior |
|------------|-------|----------|
| Desktop | >= 1024px | Full layout with sidebar (admin) |
| Tablet | 768-1023px | Collapsible sidebar, adjusted grid |
| Mobile | < 768px | Stack layout, bottom nav, full-width chat |

---

## 7. Frontend Review Checklist

- [ ] All pages from Frontend PRD are implemented
- [ ] Chat streaming works with `useAIStream`
- [ ] Source citations display correctly
- [ ] Admin upload flow works end-to-end
- [ ] Responsive on mobile/tablet/desktop
- [ ] Loading/error states handled
- [ ] Feedback buttons functional
- [ ] Daylight branding applied correctly
- [ ] Accessibility basics (keyboard nav, screen reader labels)
