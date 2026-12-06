"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { BookOpen, Send, ShieldAlert, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { apiFetch } from "@/lib/api";

type Citation = {
  source: string;
  section: string;
  score: number;
  excerpt: string;
};

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  mode?: string;
  disclaimer?: string;
  citations?: Citation[];
};

const SAMPLE_QUESTIONS = [
  "What are Anwar's EMBRACE-MTL thesis results and architecture?",
  "Explain how SiameseCV works and its limitations.",
  "What was Anwar's role in the 2025 Best AI Awards VLM project?",
  "Summarize Anwar's education, GPA, and coursework.",
  "What industry experience does Anwar have at TAO Digital Solutions?",
  "What are his proposed PhD research directions?",
];

export default function AssistantPage() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hello. I am **Anwar AI**, a source-grounded portfolio assistant backed by FastAPI retrieval over Anwar Hussain Sofi's verified thesis, manuscripts, transcripts, and CV. Ask a question or pick one of the prompts below.",
      mode: "ready",
    },
  ]);

  const askQuestion = async (questionText: string) => {
    const q = questionText.trim();
    if (!q || loading) return;

    setErrorMsg(null);
    setMessages((prev) => [...prev, { role: "user", content: q }]);
    setInput("");
    setLoading(true);

    try {
      const resp = await apiFetch<{
        mode: string;
        answer: string;
        citations: Citation[];
        disclaimer: string;
      }>("/api/v1/assistant/query", {
        method: "POST",
        body: JSON.stringify({ question: q, top_k: 4 }),
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: resp.answer,
          mode: resp.mode,
          disclaimer: resp.disclaimer,
          citations: resp.citations,
        },
      ]);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "FastAPI backend is unreachable.";
      setErrorMsg(
        `Unable to reach FastAPI assistant endpoint (${msg}). Start the backend on port 8000 to enable live retrieval.`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <SectionHeading
        eyebrow="Anwar AI · Portfolio RAG"
        title="Research & Portfolio Assistant"
        description="Answers strictly from verified portfolio documents with inline source citations. When LLM_API_KEY is unconfigured, runs in Deterministic Grounded Retrieval Mode rather than fabricating answers."
      />

      <div className="mt-6 flex flex-wrap gap-2">
        {SAMPLE_QUESTIONS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => askQuestion(q)}
            disabled={loading}
            className="rounded-lg border border-border bg-surface px-3 py-1.5 text-left text-xs text-muted transition-colors hover:border-accent/50 hover:text-foreground disabled:opacity-50"
          >
            {q}
          </button>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-border bg-surface flex flex-col overflow-hidden">
        <div className="flex items-center justify-between border-b border-border bg-elevated/60 px-5 py-3 text-xs">
          <span className="inline-flex items-center gap-2 font-mono text-accent">
            <Sparkles className="h-4 w-4" />
            Grounded Retrieval · Prompt-Injection Guarded
          </span>
          <span className="font-mono text-muted">POST /api/v1/assistant/query</span>
        </div>

        <div className="max-h-[540px] min-h-[320px] space-y-5 overflow-y-auto p-6">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`rounded-xl p-4 ${
                msg.role === "user"
                  ? "ml-auto max-w-2xl border border-accent/40 bg-accent/10 text-foreground"
                  : "border border-border bg-canvas text-foreground"
              }`}
            >
              <div className="mb-1.5 flex items-center justify-between text-[11px] font-mono text-muted">
                <span>{msg.role === "user" ? "Visitor" : "Anwar AI"}</span>
                {msg.mode && msg.mode !== "ready" && (
                  <span className="rounded bg-surface px-2 py-0.5 text-accent">
                    {msg.mode === "llm_synthesized_rag"
                      ? "LLM-Synthesized RAG"
                      : "Deterministic Retrieval"}
                  </span>
                )}
              </div>

              <div className="prose prose-sm dark:prose-invert max-w-none text-sm leading-relaxed">
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              </div>

              {msg.disclaimer && (
                <p className="mt-3 text-[11px] font-mono text-muted">{msg.disclaimer}</p>
              )}

              {msg.citations && msg.citations.length > 0 && (
                <div className="mt-4 border-t border-border pt-3">
                  <p className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-accent">
                    <BookOpen className="h-3.5 w-3.5" />
                    Retrieved Sources ({msg.citations.length})
                  </p>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {msg.citations.map((c, cIdx) => (
                      <div
                        key={cIdx}
                        className="rounded-lg border border-border bg-surface p-2.5 text-xs"
                      >
                        <div className="flex items-center justify-between font-mono text-[11px] text-foreground">
                          <span>{c.section}</span>
                          <span className="text-accent">sim {c.score.toFixed(2)}</span>
                        </div>
                        <p className="mt-0.5 text-[11px] text-muted">{c.source}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {errorMsg && (
          <div className="mx-6 mb-4 flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200">
            <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            askQuestion(input);
          }}
          className="border-t border-border bg-elevated/40 p-4 flex gap-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about EMBRACE-MTL, SiameseCV, NTOU coursework, or TAO Digital..."
            aria-label="Ask Anwar AI a question"
            className="flex-1 rounded-lg border border-border bg-canvas px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-accent-strong disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            {loading ? "Querying..." : "Ask"}
          </button>
        </form>
      </div>
    </div>
  );
}
