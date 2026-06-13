import React, { useEffect, useRef, useState } from "react";
import api from "@/lib/api";
import { Send, Sparkles, Bot, User } from "lucide-react";

const SUGGESTIONS = [
  "Help me structure a build-vs-buy decision for our analytics stack.",
  "What questions should I ask before approving a 6-figure marketing budget?",
  "How do I de-risk a Series B fundraise decision in a tough market?",
  "Outline a pre-mortem for migrating to multi-region.",
];

export default function AIChat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sessionId, setSessionId] = useState(null);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function send(message) {
    if (!message.trim() || loading) return;
    setMessages((m) => [...m, { role: "user", content: message }]);
    setInput("");
    setLoading(true);
    try {
      const r = await api.post("/chat", { message, session_id: sessionId });
      setSessionId(r.data.session_id);
      setMessages((m) => [...m, { role: "assistant", content: r.data.reply }]);
    } catch (e) {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "Failed to reach the AI service. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(e) {
    e.preventDefault();
    send(input);
  }

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col" data-testid="ai-chat-page">
      <div className="flex items-end justify-between mb-4">
        <div>
          <div className="label-eyebrow">Copilot</div>
          <h1 className="font-sora text-3xl font-semibold mt-1 flex items-center gap-2">
            <Sparkles size={22} className="text-violet-300" />
            AI Chat
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Powered by Gemini 2.5 · Multi-turn session
          </p>
        </div>
        <div className="text-xs font-mono text-slate-500">
          {sessionId ? `session: ${sessionId.slice(0, 8)}` : "new session"}
        </div>
      </div>

      <div className="card flex-1 flex flex-col overflow-hidden">
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-4"
          data-testid="chat-messages"
        >
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto">
              <div className="w-14 h-14 rounded-2xl bg-violet-600/10 border border-violet-500/30 flex items-center justify-center mb-4 glow-violet">
                <Sparkles size={22} className="text-violet-300" />
              </div>
              <h3 className="font-sora text-lg font-semibold">
                Ask DecisionLens AI anything.
              </h3>
              <p className="text-slate-400 text-sm mt-1 mb-6">
                Frame decisions, run pre-mortems, get critique. Try a starter ↓
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 w-full">
                {SUGGESTIONS.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => send(s)}
                    className="card p-3 text-left text-sm text-slate-300 hover:border-violet-500/30 transition-colors"
                    data-testid={`chat-suggestion-${i}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}
              data-testid={`chat-msg-${i}`}
            >
              {m.role === "assistant" && (
                <div className="w-8 h-8 rounded-lg bg-violet-600/15 border border-violet-500/30 flex items-center justify-center shrink-0">
                  <Bot size={14} className="text-violet-300" />
                </div>
              )}
              <div
                className={`max-w-[70%] rounded-xl px-4 py-3 text-sm whitespace-pre-wrap leading-relaxed ${
                  m.role === "user"
                    ? "bg-violet-600 text-white"
                    : "bg-slate-800/70 border border-white/5 text-slate-200"
                }`}
              >
                {m.content}
              </div>
              {m.role === "user" && (
                <div className="w-8 h-8 rounded-lg bg-blue-600/15 border border-blue-500/30 flex items-center justify-center shrink-0">
                  <User size={14} className="text-blue-300" />
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="flex gap-3" data-testid="chat-loading">
              <div className="w-8 h-8 rounded-lg bg-violet-600/15 border border-violet-500/30 flex items-center justify-center shrink-0">
                <Bot size={14} className="text-violet-300" />
              </div>
              <div className="bg-slate-800/70 border border-white/5 rounded-xl px-4 py-3 text-sm text-slate-400">
                <span className="inline-flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse [animation-delay:200ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse [animation-delay:400ms]" />
                </span>
              </div>
            </div>
          )}
        </div>

        <form
          onSubmit={onSubmit}
          className="border-t border-white/5 p-4 flex gap-2 bg-slate-900/40"
          data-testid="chat-form"
        >
          <input
            data-testid="chat-input"
            className="input flex-1"
            placeholder="Ask DecisionLens AI…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="btn btn-primary disabled:opacity-60"
            data-testid="chat-send"
          >
            <Send size={14} /> Send
          </button>
        </form>
      </div>
    </div>
  );
}
