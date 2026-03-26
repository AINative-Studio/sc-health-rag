export interface Guide {
  id: string;
  title: string;
  description: string;
  category: GuideCategory;
  source_url: string;
  file_key: string;
  content_type: "pdf" | "txt" | "md" | "html";
  status: "processing" | "ready" | "error";
  chunk_count: number;
  metadata: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export type GuideCategory =
  | "medi_cal"
  | "calfresh"
  | "calworks"
  | "general_assistance"
  | "ihss"
  | "adult_services"
  | "child_welfare"
  | "general";

export const CATEGORY_LABELS: Record<GuideCategory, string> = {
  medi_cal: "Medi-Cal",
  calfresh: "CalFresh",
  calworks: "CalWORKs",
  general_assistance: "General Assistance",
  ihss: "IHSS",
  adult_services: "Adult Services",
  child_welfare: "Child Welfare",
  general: "General Info",
};

export const CATEGORY_COLORS: Record<GuideCategory, string> = {
  medi_cal: "bg-blue-100 text-blue-700",
  calfresh: "bg-green-100 text-green-700",
  calworks: "bg-purple-100 text-purple-700",
  general_assistance: "bg-amber-100 text-amber-700",
  ihss: "bg-teal-100 text-teal-700",
  adult_services: "bg-rose-100 text-rose-700",
  child_welfare: "bg-indigo-100 text-indigo-700",
  general: "bg-gray-100 text-gray-700",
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
  content_type: "pdf" | "txt" | "md" | "html";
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
