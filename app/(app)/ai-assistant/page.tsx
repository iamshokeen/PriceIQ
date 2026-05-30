"use client";

import { useEffect, useRef, useState } from "react";
import { cx } from "@/lib/format";

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTED = [
  "Which models are we consistently overpricing in Mumbai compared to Spinny?",
  "What's the revenue impact if we correct Bangalore hatchback pricing to market?",
  "Show me inventory with >45 days aging and high price gap.",
  "Forecast SUV demand for the upcoming festive week.",
];

const SAMPLE_PROMPTS = [
  { title: "Mumbai Sedan Overpricing", date: "Today, 10:14" },
  { title: "Bangalore Hatchback Review", date: "31 May, 16:22" },
  { title: "Spinny Competitive Index", date: "30 May, 09:01" },
  { title: "Quarterly Price Volatility", date: "29 May, 13:55" },
];

export default function AssistantPage() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function send(text: string) {
    if (!text.trim() || loading) return;
    setError(null);
    const next: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setMessages([...next, { role: "assistant", content: data.message }]);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-[240px_1fr] gap-6 -mx-6 -my-6 h-[calc(100vh-4rem)]">
      <aside className="bg-surface-container-low border-r border-outline-variant p-4 overflow-y-auto">
        <button
          onClick={() => setMessages([])}
          className="w-full flex items-center justify-center gap-2 bg-primary text-on-primary px-4 py-2 rounded text-label-caps font-semibold hover:bg-primary-container mb-4"
        >
          <span className="material-symbols-outlined text-[16px]">add</span>
          NEW ANALYSIS
        </button>
        <div className="flex items-center gap-2 text-label-caps text-good mb-2 px-1">
          <span className="w-1.5 h-1.5 bg-good rounded-full pulse-dot" />
          SYSTEM ONLINE
        </div>
        <h3 className="text-label-caps text-on-surface-variant mt-6 mb-2 px-1">RECENT</h3>
        <div className="space-y-1">
          {SAMPLE_PROMPTS.map((p) => (
            <button
              key={p.title}
              className="block w-full text-left px-2 py-2 rounded hover:bg-surface-container-high text-body-sm"
            >
              <p className="font-medium truncate">{p.title}</p>
              <p className="text-[11px] text-on-surface-variant">{p.date}</p>
            </button>
          ))}
        </div>
      </aside>

      <section className="flex flex-col h-full pr-6">
        <div ref={scrollRef} className="flex-1 overflow-y-auto py-6 pr-2">
          {messages.length === 0 && (
            <div className="max-w-2xl mx-auto pt-12 text-center space-y-8">
              <div>
                <span
                  className="material-symbols-outlined text-primary text-[40px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  auto_awesome
                </span>
                <h2 className="text-headline-md mt-3">How can I optimize pricing today?</h2>
                <p className="text-body-sm text-on-surface-variant mt-1">
                  Analyse market trends, identify revenue leakage, and get real-time parity insights across 12 cities.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 text-left">
                {SUGGESTED.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="bg-surface-container border border-outline-variant rounded p-4 hover:border-primary hover:bg-surface-container-high transition-colors text-body-sm"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m, i) => (
            <div key={i} className={cx("max-w-3xl mx-auto mb-6 flex gap-3", m.role === "user" ? "justify-end" : "justify-start")}>
              {m.role === "assistant" && (
                <div className="w-8 h-8 rounded bg-primary/20 border border-primary flex items-center justify-center flex-shrink-0">
                  <span
                    className="material-symbols-outlined text-primary text-[18px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    auto_awesome
                  </span>
                </div>
              )}
              <div
                className={cx(
                  "rounded-lg px-4 py-3 max-w-[80%]",
                  m.role === "user"
                    ? "bg-secondary-container text-on-secondary-container"
                    : "bg-surface-container border border-outline-variant"
                )}
              >
                <div className="text-body-sm whitespace-pre-wrap leading-relaxed">{m.content}</div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="max-w-3xl mx-auto mb-6 flex gap-3">
              <div className="w-8 h-8 rounded bg-primary/20 border border-primary flex items-center justify-center flex-shrink-0">
                <span
                  className="material-symbols-outlined text-primary text-[18px] animate-pulse"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  auto_awesome
                </span>
              </div>
              <div className="bg-surface-container border border-outline-variant rounded-lg px-4 py-3 text-body-sm text-on-surface-variant">
                Analysing inventory…
              </div>
            </div>
          )}

          {error && (
            <div className="max-w-3xl mx-auto mb-6 bg-error/10 border border-error/30 rounded p-3 text-body-sm text-error">
              {error}
            </div>
          )}
        </div>

        <div className="py-4 border-t border-outline-variant">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="max-w-3xl mx-auto flex items-center gap-2 bg-surface-container-low border border-outline-variant rounded px-3 py-2 focus-within:border-primary"
          >
            <span className="material-symbols-outlined text-on-surface-variant text-[20px]">prompt_suggestion</span>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about price elasticity, inventory aging, or competitor positioning…"
              className="bg-transparent flex-1 focus:outline-none text-body-sm"
            />
            <span className="text-[10px] text-on-surface-variant">Press ↵ to send</span>
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center disabled:opacity-40"
            >
              <span className="material-symbols-outlined text-[18px]">send</span>
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
