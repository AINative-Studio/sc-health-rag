export interface Guide {
  id: string;
  title: string;
  description: string;
  category: GuideCategory;
  source_url: string;
  file_key: string;
  content_type: "pdf" | "txt" | "md";
  status: "processing" | "ready" | "error";
  chunk_count: number;
  metadata: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export type GuideCategory =
  | "device_setup"
  | "ethernet"
  | "apps"
  | "troubleshooting"
  | "solos";

export const CATEGORY_LABELS: Record<GuideCategory, string> = {
  device_setup: "Device Setup",
  ethernet: "Ethernet",
  apps: "Apps",
  troubleshooting: "Troubleshooting",
  solos: "Sol:OS",
};

export const CATEGORY_COLORS: Record<GuideCategory, string> = {
  device_setup: "bg-blue-100 text-blue-700",
  ethernet: "bg-purple-100 text-purple-700",
  apps: "bg-green-100 text-green-700",
  troubleshooting: "bg-red-100 text-red-700",
  solos: "bg-amber-100 text-amber-700",
};

export interface GuideChunk {
  id: string;
  guide_id: string;
  chunk_index: number;
  content: string;
  section_title: string;
  metadata: {
    page_number?: number;
    char_start?: number;
    char_end?: number;
  };
  created_at: string;
}

export interface Conversation {
  id: string;
  session_id: string;
  started_at: string;
  last_message_at: string;
  message_count: number;
  metadata: Record<string, unknown>;
}

export interface Message {
  id: string;
  conversation_id: string;
  role: "user" | "assistant" | "system";
  content: string;
  sources: Source[];
  token_count: number;
  latency_ms: number;
  feedback: "positive" | "negative" | null;
  created_at: string;
  isStreaming?: boolean;
}

export interface Source {
  guide_id: string;
  chunk_id: string;
  guide_title: string;
  section: string;
  relevance_score: number;
  content_preview?: string;
}

export interface ChatRequest {
  message: string;
  conversation_id?: string;
  session_id: string;
}

export interface IngestRequest {
  title: string;
  description?: string;
  category: GuideCategory;
  source_url?: string;
  content: string;
  content_type: "pdf" | "txt" | "md";
}

export interface SearchResult {
  chunk_id: string;
  guide_id: string;
  guide_title: string;
  section_title: string;
  content: string;
  content_preview: string;
  relevance_score: number;
  category: string;
}

export interface QueryLog {
  id: string;
  query: string;
  response_preview: string;
  sources_count: number;
  latency_ms: number;
  mode: "full" | "demo";
  feedback: "positive" | "negative" | null;
  session_id: string;
  created_at: string;
}
