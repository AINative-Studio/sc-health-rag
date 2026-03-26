import { Guide, GuideChunk, Message, Conversation, SearchResult, QueryLog } from "@/types";
import { v4 as uuidv4 } from "uuid";

// In-memory store for hackathon MVP
// In production, this would use ZeroDB via AINative API

const guides: Map<string, Guide> = new Map();
const chunks: Map<string, GuideChunk> = new Map();
const conversations: Map<string, Conversation> = new Map();
const messages: Map<string, Message[]> = new Map();
const queryLogs: Map<string, QueryLog> = new Map();

// --- Improved search engine for demo (in production: vector embeddings) ---

const STOP_WORDS = new Set([
  "i", "me", "my", "we", "our", "you", "your", "it", "its", "he", "she",
  "they", "them", "this", "that", "these", "those", "is", "am", "are", "was",
  "were", "be", "been", "being", "have", "has", "had", "do", "does", "did",
  "will", "would", "could", "should", "shall", "can", "may", "might",
  "a", "an", "the", "and", "but", "or", "nor", "not", "no", "so", "if",
  "of", "at", "by", "for", "with", "on", "in", "to", "from", "up", "out",
  "about", "into", "through", "during", "before", "after", "above", "below",
  "between", "under", "again", "then", "once", "here", "there", "when",
  "where", "why", "how", "what", "which", "who", "whom", "all", "each",
  "every", "any", "both", "few", "more", "most", "other", "some", "such",
  "than", "too", "very", "just", "also", "now", "get", "got", "make",
]);

// Synonyms / related terms to expand query coverage
const SYNONYMS: Record<string, string[]> = {
  "medi-cal": ["medical", "medicaid", "health insurance", "health coverage", "medi cal"],
  "medical": ["medi-cal", "medicaid", "health insurance", "health coverage"],
  "medicaid": ["medi-cal", "medical", "health coverage"],
  "calfresh": ["food stamps", "snap", "ebt", "food assistance", "food benefits", "cal fresh"],
  "food": ["calfresh", "snap", "ebt", "nutrition", "groceries", "meals"],
  "snap": ["calfresh", "food stamps", "ebt", "food assistance"],
  "ebt": ["calfresh", "snap", "food stamps", "electronic benefit"],
  "calworks": ["welfare", "cash assistance", "tanf", "cash aid", "cal works"],
  "welfare": ["calworks", "cash assistance", "cash aid", "benefits"],
  "ihss": ["in-home supportive services", "home care", "caregiver", "in home"],
  "caregiver": ["ihss", "in-home supportive services", "home care", "provider"],
  "abuse": ["neglect", "report", "hotline", "protective services", "maltreatment"],
  "neglect": ["abuse", "report", "protective services"],
  "child": ["children", "kids", "minor", "youth", "juvenile"],
  "elder": ["elderly", "senior", "aging", "older adult", "aged"],
  "senior": ["elder", "elderly", "aging", "older adult"],
  "apply": ["application", "applying", "sign up", "enroll", "enrollment", "register"],
  "application": ["apply", "applying", "sign up", "enroll"],
  "eligible": ["eligibility", "qualify", "qualification", "requirements"],
  "eligibility": ["eligible", "qualify", "qualification", "requirements", "income limits"],
  "qualify": ["eligible", "eligibility", "requirements", "income limits"],
  "income": ["earnings", "wages", "salary", "pay", "money"],
  "benefits": ["assistance", "aid", "help", "services", "support"],
  "assistance": ["benefits", "aid", "help", "services", "support"],
  "office": ["location", "address", "building", "where"],
  "location": ["office", "address", "where", "directions"],
  "renew": ["renewal", "recertification", "recertify", "continue"],
  "renewal": ["renew", "recertification", "recertify"],
  "disability": ["disabled", "ssi", "ssp", "impairment", "handicap"],
  "disabled": ["disability", "ssi", "impairment"],
  "housing": ["rent", "shelter", "homeless", "home"],
  "homeless": ["housing", "shelter", "unhoused"],
  "general assistance": ["ga", "county aid", "indigent"],
  "report": ["reporting", "hotline", "call", "notify"],
  "documents": ["documentation", "paperwork", "proof", "verification", "papers"],
};

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s:'-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 0);
}

function getQueryTerms(query: string): string[] {
  return tokenize(query).filter((t) => !STOP_WORDS.has(t) && t.length >= 2);
}

function expandQuery(terms: string[]): Set<string> {
  const expanded = new Set(terms);
  for (const term of terms) {
    const syns = SYNONYMS[term];
    if (syns) {
      for (const s of syns) {
        // Add both the full synonym phrase and individual words
        expanded.add(s);
        for (const w of s.split(/\s+/)) {
          if (!STOP_WORDS.has(w) && w.length >= 2) expanded.add(w);
        }
      }
    }
  }
  return expanded;
}

function computeRelevance(
  query: string,
  content: string,
  guideTitle: string,
  sectionTitle: string,
  allChunkCount: number
): number {
  const queryTerms = getQueryTerms(query);
  if (queryTerms.length === 0) return 0;

  const expandedTerms = expandQuery(queryTerms);
  const contentLower = content.toLowerCase();
  const titleLower = guideTitle.toLowerCase();
  const sectionLower = sectionTitle.toLowerCase();
  const queryLower = query.toLowerCase();

  let score = 0;

  // 1. Exact phrase match in title (highest signal)
  for (const term of queryTerms) {
    if (titleLower.includes(term)) score += 15;
  }

  // 2. Multi-word phrase match in title
  //    e.g. "travel" in "Recommended Accessories for Travel"
  const queryBigrams = buildNGrams(queryTerms, 2);
  const queryTrigrams = buildNGrams(queryTerms, 3);

  for (const phrase of queryBigrams) {
    if (titleLower.includes(phrase)) score += 25;
    if (sectionLower.includes(phrase)) score += 15;
    if (contentLower.includes(phrase)) score += 8;
  }
  for (const phrase of queryTrigrams) {
    if (titleLower.includes(phrase)) score += 30;
    if (sectionLower.includes(phrase)) score += 20;
    if (contentLower.includes(phrase)) score += 10;
  }

  // 3. Section title matches (strong signal)
  for (const term of queryTerms) {
    if (sectionLower.includes(term)) score += 10;
  }

  // 4. Expanded synonym matches in title and section
  for (const term of expandedTerms) {
    if (!queryTerms.includes(term)) {
      // Synonym expansions — title matches get strong boost
      if (titleLower.includes(term)) score += 12;
      if (sectionLower.includes(term)) score += 5;
    }
  }

  // 4b. Stemmed title matching — check if query root words appear in title
  //     e.g. "compatible" should strongly boost "Compatibility Guide"
  const titleWords = tokenize(titleLower);
  for (const qt of queryTerms) {
    for (const tw of titleWords) {
      // Shared prefix of 5+ chars = likely same root word
      if (qt.length >= 5 && tw.length >= 5) {
        const prefixLen = sharedPrefix(qt, tw);
        if (prefixLen >= 5) {
          score += 18;
        }
      }
    }
  }

  // 5. Content term frequency (with expanded terms, diminishing returns)
  const contentWords = tokenize(contentLower);
  const contentWordSet = new Set(contentWords);
  let contentMatchCount = 0;

  for (const term of expandedTerms) {
    if (term.includes(" ")) {
      // Phrase match in content
      if (contentLower.includes(term)) {
        score += 6;
        contentMatchCount++;
      }
    } else if (contentWordSet.has(term)) {
      // Count occurrences but with diminishing returns
      const count = contentWords.filter((w) => w === term).length;
      score += Math.min(count, 3) * 2; // Cap at 3 occurrences per term
      contentMatchCount++;
    }
  }

  // 6. Coverage bonus: reward chunks that match MORE distinct query terms
  const originalTermsMatched = queryTerms.filter(
    (t) =>
      contentLower.includes(t) ||
      titleLower.includes(t) ||
      sectionLower.includes(t)
  ).length;
  const coverage = originalTermsMatched / queryTerms.length;
  score *= 0.5 + coverage; // Multiply score by 0.5-1.5 based on term coverage

  // 7. Penalize very short chunks (likely just headings)
  if (contentWords.length < 10) {
    score *= 0.3;
  }

  return score;
}

function buildNGrams(terms: string[], n: number): string[] {
  const ngrams: string[] = [];
  for (let i = 0; i <= terms.length - n; i++) {
    ngrams.push(terms.slice(i, i + n).join(" "));
  }
  return ngrams;
}

function sharedPrefix(a: string, b: string): number {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return i;
}

export const guideStore = {
  getAll(): Guide[] {
    return Array.from(guides.values()).sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  },

  getById(id: string): Guide | undefined {
    return guides.get(id);
  },

  create(data: Omit<Guide, "id" | "created_at" | "updated_at">): Guide {
    const guide: Guide = {
      ...data,
      id: uuidv4(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    guides.set(guide.id, guide);
    return guide;
  },

  update(id: string, data: Partial<Guide>): Guide | undefined {
    const existing = guides.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...data, updated_at: new Date().toISOString() };
    guides.set(id, updated);
    return updated;
  },

  delete(id: string): boolean {
    // Also delete associated chunks
    const guideChunks = Array.from(chunks.values()).filter(
      (c) => c.guide_id === id
    );
    for (const chunk of guideChunks) {
      chunks.delete(chunk.id);
    }
    return guides.delete(id);
  },
};

export const chunkStore = {
  getByGuideId(guideId: string): GuideChunk[] {
    return Array.from(chunks.values())
      .filter((c) => c.guide_id === guideId)
      .sort((a, b) => a.chunk_index - b.chunk_index);
  },

  create(data: Omit<GuideChunk, "id" | "created_at">): GuideChunk {
    const chunk: GuideChunk = {
      ...data,
      id: uuidv4(),
      created_at: new Date().toISOString(),
    };
    chunks.set(chunk.id, chunk);
    return chunk;
  },

  search(query: string, topK = 5): SearchResult[] {
    const allChunks = Array.from(chunks.values());
    const results: SearchResult[] = [];

    for (const chunk of allChunks) {
      const guide = guides.get(chunk.guide_id);
      if (!guide || guide.status !== "ready") continue;

      const score = computeRelevance(
        query,
        chunk.content,
        guide.title,
        chunk.section_title,
        allChunks.length
      );
      if (score > 0) {
        results.push({
          chunk_id: chunk.id,
          guide_id: chunk.guide_id,
          guide_title: guide.title,
          section_title: chunk.section_title,
          content: chunk.content,
          content_preview: chunk.content.slice(0, 200),
          relevance_score: score,
          category: guide.category,
        });
      }
    }

    // Deduplicate: keep only the best chunk per guide (to get diverse results)
    const bestPerGuide = new Map<string, SearchResult>();
    const sorted = results.sort((a, b) => b.relevance_score - a.relevance_score);
    for (const r of sorted) {
      if (!bestPerGuide.has(r.guide_id)) {
        bestPerGuide.set(r.guide_id, r);
      }
    }

    // Return top results, preferring diverse guides but allowing duplicates if needed
    const diverse = Array.from(bestPerGuide.values()).sort(
      (a, b) => b.relevance_score - a.relevance_score
    );
    // Fill remaining slots with next-best chunks from top guides
    const remaining = sorted.filter(
      (r) => !diverse.find((d) => d.chunk_id === r.chunk_id)
    );
    const combined = [...diverse, ...remaining].slice(0, topK);

    return combined;
  },

  findByContent(content: string): { chunk: GuideChunk; guide: Guide } | null {
    for (const chunk of chunks.values()) {
      if (chunk.content === content) {
        const guide = guides.get(chunk.guide_id);
        if (guide) return { chunk, guide };
      }
    }
    return null;
  },

  deleteByGuideId(guideId: string): void {
    const guideChunks = Array.from(chunks.values()).filter(
      (c) => c.guide_id === guideId
    );
    for (const chunk of guideChunks) {
      chunks.delete(chunk.id);
    }
  },
};

export const conversationStore = {
  getOrCreate(sessionId: string): Conversation {
    // Find existing conversation for this session
    const existing = Array.from(conversations.values()).find(
      (c) => c.session_id === sessionId
    );
    if (existing) return existing;

    const conversation: Conversation = {
      id: uuidv4(),
      session_id: sessionId,
      started_at: new Date().toISOString(),
      last_message_at: new Date().toISOString(),
      message_count: 0,
      metadata: {},
    };
    conversations.set(conversation.id, conversation);
    messages.set(conversation.id, []);
    return conversation;
  },

  getMessages(conversationId: string): Message[] {
    return messages.get(conversationId) || [];
  },

  addMessage(
    conversationId: string,
    data: Omit<Message, "id" | "created_at" | "isStreaming">
  ): Message {
    const message: Message = {
      ...data,
      id: uuidv4(),
      created_at: new Date().toISOString(),
    };

    const conversationMessages = messages.get(conversationId) || [];
    conversationMessages.push(message);
    messages.set(conversationId, conversationMessages);

    // Update conversation
    const conversation = conversations.get(conversationId);
    if (conversation) {
      conversation.last_message_at = new Date().toISOString();
      conversation.message_count = conversationMessages.length;
    }

    return message;
  },

  updateMessageFeedback(
    conversationId: string,
    messageId: string,
    feedback: "positive" | "negative"
  ): boolean {
    const conversationMessages = messages.get(conversationId);
    if (!conversationMessages) return false;

    const message = conversationMessages.find((m) => m.id === messageId);
    if (!message) return false;

    message.feedback = feedback;
    return true;
  },
};

export const queryLogStore = {
  log(data: Omit<QueryLog, "id" | "created_at">): QueryLog {
    const entry: QueryLog = {
      ...data,
      id: uuidv4(),
      created_at: new Date().toISOString(),
    };
    queryLogs.set(entry.id, entry);
    return entry;
  },

  getAll(): QueryLog[] {
    return Array.from(queryLogs.values()).sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  },

  getStats() {
    const all = this.getAll();
    const total = all.length;
    if (total === 0) {
      return {
        totalQueries: 0,
        avgLatencyMs: 0,
        positiveCount: 0,
        negativeCount: 0,
        satisfactionRate: 0,
        topQueries: [],
      };
    }

    const avgLatency = all.reduce((sum, q) => sum + q.latency_ms, 0) / total;
    const positiveCount = all.filter((q) => q.feedback === "positive").length;
    const negativeCount = all.filter((q) => q.feedback === "negative").length;
    const feedbackTotal = positiveCount + negativeCount;
    const satisfactionRate = feedbackTotal > 0 ? positiveCount / feedbackTotal : 0;

    return {
      totalQueries: total,
      avgLatencyMs: Math.round(avgLatency),
      positiveCount,
      negativeCount,
      satisfactionRate: Math.round(satisfactionRate * 100),
      topQueries: all.slice(0, 20),
    };
  },
};
