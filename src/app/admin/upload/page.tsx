"use client";

import { useState, useCallback } from "react";
import { Upload, FileText, CheckCircle2, AlertCircle, X } from "lucide-react";
import { GuideCategory, CATEGORY_LABELS } from "@/types";
import { addToast } from "@/components/shared/Toast";

interface UploadState {
  status: "idle" | "uploading" | "processing" | "done" | "error";
  progress: number;
  message: string;
}

export default function UploadPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<GuideCategory>("device_setup");
  const [sourceUrl, setSourceUrl] = useState("");
  const [content, setContent] = useState("");
  const [uploadState, setUploadState] = useState<UploadState>({
    status: "idle",
    progress: 0,
    message: "",
  });
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      handleFile(file);
    }
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleFile = async (file: File) => {
    const validTypes = [
      "text/plain",
      "text/markdown",
      "application/pdf",
    ];
    const validExtensions = [".txt", ".md", ".pdf"];

    const extension = "." + file.name.split(".").pop()?.toLowerCase();

    if (!validTypes.includes(file.type) && !validExtensions.includes(extension)) {
      addToast("error", "Please upload a TXT, MD, or PDF file");
      return;
    }

    if (!title) {
      setTitle(file.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "));
    }

    const text = await file.text();
    setContent(text);
    addToast("success", `File "${file.name}" loaded successfully`);
  };

  const handleSubmit = async () => {
    if (!title || !content) {
      addToast("error", "Please provide a title and content");
      return;
    }

    setUploadState({ status: "uploading", progress: 30, message: "Uploading guide..." });

    try {
      setUploadState({ status: "processing", progress: 60, message: "Chunking content..." });

      const response = await fetch("/api/ingest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          category,
          source_url: sourceUrl,
          content,
          content_type: "md",
        }),
      });

      if (!response.ok) throw new Error("Ingest failed");

      const data = await response.json();

      setUploadState({
        status: "done",
        progress: 100,
        message: `Guide ingested successfully! Created ${data.chunks_created} chunks.`,
      });

      addToast("success", `"${title}" ingested with ${data.chunks_created} chunks`);

      // Reset form after a delay
      setTimeout(() => {
        setTitle("");
        setDescription("");
        setContent("");
        setSourceUrl("");
        setUploadState({ status: "idle", progress: 0, message: "" });
      }, 3000);
    } catch {
      setUploadState({
        status: "error",
        progress: 0,
        message: "Failed to ingest guide. Please try again.",
      });
      addToast("error", "Failed to ingest guide");
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold text-[var(--foreground)] mb-1">
        Upload Guide
      </h1>
      <p className="text-sm text-[var(--muted-foreground)] mb-6">
        Upload a support guide to add it to the knowledge base. The guide will be automatically chunked and indexed for search.
      </p>

      {/* Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all mb-6 ${
          isDragging
            ? "border-[var(--primary)] bg-[var(--primary)]/5"
            : content
            ? "border-green-300 bg-green-50"
            : "border-[var(--border)] hover:border-[var(--primary)]/50"
        }`}
      >
        {content ? (
          <div className="flex items-center justify-center gap-3">
            <CheckCircle2 size={24} className="text-green-600" />
            <div>
              <p className="font-medium text-green-700">Content loaded</p>
              <p className="text-xs text-green-600">
                {content.length} characters &middot;{" "}
                {Math.ceil(content.length / 4 / 500)} estimated chunks
              </p>
            </div>
            <button
              onClick={() => setContent("")}
              className="ml-4 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            >
              <X size={18} />
            </button>
          </div>
        ) : (
          <>
            <Upload
              size={32}
              className="mx-auto mb-3 text-[var(--muted-foreground)]"
            />
            <p className="font-medium text-[var(--foreground)] mb-1">
              Drop your guide here
            </p>
            <p className="text-xs text-[var(--muted-foreground)] mb-3">
              Supports PDF, TXT, and MD files
            </p>
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--muted)] text-sm font-medium text-[var(--foreground)] cursor-pointer hover:bg-[var(--border)] transition-colors">
              <FileText size={14} />
              Browse Files
              <input
                type="file"
                accept=".txt,.md,.pdf"
                onChange={handleFileInput}
                className="hidden"
              />
            </label>
          </>
        )}
      </div>

      {/* Form Fields */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[var(--foreground)] mb-1">
            Guide Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Getting Started with DC-1"
            className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[var(--foreground)] mb-1">
            Description
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Brief description of the guide"
            className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[var(--foreground)] mb-1">
            Category <span className="text-red-500">*</span>
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as GuideCategory)}
            className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] text-sm text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)]"
          >
            {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-[var(--foreground)] mb-1">
            Source URL (optional)
          </label>
          <input
            type="url"
            value={sourceUrl}
            onChange={(e) => setSourceUrl(e.target.value)}
            placeholder="https://daylightcomputer.com/guides/..."
            className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)]"
          />
        </div>

        {/* Manual content input */}
        {!content && (
          <div>
            <label className="block text-sm font-medium text-[var(--foreground)] mb-1">
              Or paste content directly
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste your guide content here (supports Markdown)..."
              rows={8}
              className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] resize-y"
            />
          </div>
        )}

        {/* Progress Bar */}
        {uploadState.status !== "idle" && (
          <div className="rounded-xl border border-[var(--border)] p-4">
            <div className="flex items-center gap-2 mb-2">
              {uploadState.status === "done" ? (
                <CheckCircle2 size={16} className="text-green-600" />
              ) : uploadState.status === "error" ? (
                <AlertCircle size={16} className="text-red-600" />
              ) : (
                <div className="w-4 h-4 border-2 border-[var(--primary)] border-t-transparent rounded-full animate-spin" />
              )}
              <span className="text-sm font-medium">{uploadState.message}</span>
            </div>
            <div className="w-full h-2 bg-[var(--muted)] rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  uploadState.status === "error"
                    ? "bg-red-500"
                    : uploadState.status === "done"
                    ? "bg-green-500"
                    : "bg-[var(--primary)]"
                }`}
                style={{ width: `${uploadState.progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={
            !title ||
            !content ||
            uploadState.status === "uploading" ||
            uploadState.status === "processing"
          }
          className="w-full py-3 rounded-xl bg-[var(--primary)] text-white font-medium text-sm hover:bg-[var(--primary-hover)] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
        >
          {uploadState.status === "uploading" || uploadState.status === "processing"
            ? "Processing..."
            : "Ingest Guide"}
        </button>
      </div>
    </div>
  );
}
