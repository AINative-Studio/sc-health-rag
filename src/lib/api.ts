import { isApiConfigured } from "./config";

const API_URL = process.env.AINATIVE_API_URL || "https://api.ainative.studio/v1";
const API_KEY = process.env.AINATIVE_API_KEY || "";
const PROJECT_ID = process.env.AINATIVE_PROJECT_ID || "";

function getHeaders(): HeadersInit {
  return {
    "Content-Type": "application/json",
    "X-API-Key": API_KEY,
  };
}

function getProjectUrl(path: string): string {
  return `${API_URL}/public/zerodb/${PROJECT_ID}${path}`;
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  if (!isApiConfigured()) {
    throw new Error("AINative API not configured. Set AINATIVE_API_KEY and AINATIVE_PROJECT_ID in .env.local");
  }

  const url = getProjectUrl(path);
  const response = await fetch(url, {
    ...options,
    headers: {
      ...getHeaders(),
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    const error = await response.text().catch(() => "Unknown error");
    throw new Error(`API Error (${response.status}): ${error}`);
  }

  return response.json();
}

export async function apiStreamRequest(
  path: string,
  body: Record<string, unknown>
): Promise<ReadableStream> {
  if (!isApiConfigured()) {
    throw new Error("AINative API not configured. Set AINATIVE_API_KEY and AINATIVE_PROJECT_ID in .env.local");
  }

  const url = `${API_URL}${path}`;
  const response = await fetch(url, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const error = await response.text().catch(() => "Unknown error");
    throw new Error(`API Error (${response.status}): ${error}`);
  }

  if (!response.body) {
    throw new Error("No response body for streaming request");
  }

  return response.body;
}

// Database operations
export const db = {
  async createTable(name: string, columns: Record<string, unknown>[]) {
    return apiRequest("/database/tables", {
      method: "POST",
      body: JSON.stringify({ name, columns }),
    });
  },

  async insertRow(table: string, data: Record<string, unknown>) {
    return apiRequest(`/database/tables/${table}/rows`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  async getRows(table: string, params?: Record<string, string>) {
    const query = params
      ? "?" + new URLSearchParams(params).toString()
      : "";
    return apiRequest(`/database/tables/${table}/rows${query}`);
  },

  async updateRow(table: string, id: string, data: Record<string, unknown>) {
    return apiRequest(`/database/tables/${table}/rows/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },

  async deleteRow(table: string, id: string) {
    return apiRequest(`/database/tables/${table}/rows/${id}`, {
      method: "DELETE",
    });
  },
};

// Embedding operations
export const embeddings = {
  async generate(text: string): Promise<number[][]> {
    const result = await apiRequest<{ embeddings: number[][] }>(
      "/embeddings/generate",
      {
        method: "POST",
        body: JSON.stringify({ texts: [text] }),
      }
    );
    return result.embeddings;
  },

  async embedAndStore(
    text: string,
    namespace: string,
    id: string,
    metadata: Record<string, unknown>
  ) {
    return apiRequest("/embeddings/embed-and-store", {
      method: "POST",
      body: JSON.stringify({
        texts: [text],
        namespace,
        ids: [id],
        metadatas: [metadata],
      }),
    });
  },

  async embedAndStoreBatch(
    texts: string[],
    namespace: string,
    ids: string[],
    metadatas: Record<string, unknown>[]
  ) {
    return apiRequest("/embeddings/embed-and-store", {
      method: "POST",
      body: JSON.stringify({ texts, namespace, ids, metadatas }),
    });
  },

  async search(
    query: string,
    topK = 5,
    namespace = "guide_chunks",
    filter?: Record<string, unknown>
  ) {
    return apiRequest<{ results: Array<{
      document: string;
      vector_id: string;
      namespace: string;
      vector_metadata: Record<string, unknown> | null;
    }>; total_results: number }>("/embeddings/search", {
      method: "POST",
      body: JSON.stringify({
        query,
        namespace,
        top_k: topK,
        filter,
      }),
    });
  },
};

// Chat completions (not project-scoped — uses API_URL directly)
export async function chatCompletion(
  messages: Array<{ role: string; content: string }>,
  stream = false
) {
  if (!isApiConfigured()) {
    throw new Error("AINative API not configured. Set AINATIVE_API_KEY and AINATIVE_PROJECT_ID in .env.local");
  }

  const url = `${API_URL}/managed/chat/completions`;

  if (stream) {
    const response = await fetch(url, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({
        messages,
        model: "claude-sonnet-4.5",
        stream: true,
        max_tokens: 2048,
      }),
    });

    if (!response.ok) {
      const error = await response.text().catch(() => "Unknown error");
      throw new Error(`API Error (${response.status}): ${error}`);
    }

    if (!response.body) {
      throw new Error("No response body for streaming request");
    }

    return response.body as ReadableStream;
  }

  const response = await fetch(url, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify({
      messages,
      model: "claude-sonnet-4.5",
      max_tokens: 2048,
    }),
  });

  if (!response.ok) {
    const error = await response.text().catch(() => "Unknown error");
    throw new Error(`API Error (${response.status}): ${error}`);
  }

  return response.json() as Promise<{ choices: Array<{ message: { content: string } }> }>;
}

// File operations
export const files = {
  async upload(file: File) {
    const formData = new FormData();
    formData.append("file", file);

    const url = getProjectUrl("/files/upload");
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "X-API-Key": API_KEY,
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`File upload failed: ${response.statusText}`);
    }

    return response.json();
  },
};
