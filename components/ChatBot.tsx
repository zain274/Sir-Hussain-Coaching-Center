"use client";
import { useEffect, useRef, useState } from "react";
import { Bot, Send, X, MessageSquare, Loader2 } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };
const WELCOME: Msg = {
  role: "assistant",
  content: "Assalam o Alaikum! I am Sir Hussain's assistant. Ask me about courses, boards or admission.",
};
const QUICK = ["Which courses do you offer?", "How do I enroll?", "Are classes online?"];

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, open, loading]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;
    const next = [...msgs, { role: "user", content } as Msg];
    setMsgs(next); setInput(""); setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.filter((m) => m !== WELCOME) }),
      });
      const data = await res.json();
      setMsgs([...next, { role: "assistant", content: data.reply }]);
    } catch {
      setMsgs([...next, { role: "assistant", content: "Network error. Please try again." }]);
    } finally { setLoading(false); }
  }

  return (
    <>
      {open && (
        <section
          role="dialog" aria-label="Chat with Sir Hussain assistant"
          className="fixed inset-x-3 bottom-36 lg:bottom-24 z-[60] flex h-[min(520px,calc(100dvh-11rem))] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/10 sm:inset-x-auto sm:right-5 sm:w-[380px]"
        >
          <header className="flex items-center justify-between bg-navy-900 px-4 py-3 text-white">
            <span className="flex items-center gap-2 font-bold"><Bot className="h-5 w-5 text-sun" aria-hidden /> Sir Hussain Assistant</span>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-white/10">
              <X className="h-5 w-5" />
            </button>
          </header>
          <div className="flex-1 space-y-3 overflow-y-auto bg-brand-light/50 p-3" aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <p className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2 text-sm ${
                  m.role === "user" ? "rounded-br-sm bg-navy text-white" : "rounded-bl-sm bg-white text-ink shadow-sm"}`}>
                  {m.content}
                </p>
              </div>
            ))}
            {msgs.length === 1 && (
              <div className="flex flex-wrap gap-2">
                {QUICK.map((q) => (
                  <button key={q} onClick={() => send(q)} className="rounded-full border border-brand bg-white px-3 py-1.5 text-xs font-semibold text-brand hover:bg-brand hover:text-white">
                    {q}
                  </button>
                ))}
              </div>
            )}
            {loading && <p className="flex items-center gap-2 text-sm text-slate-500"><Loader2 className="h-4 w-4 animate-spin" /> Typing…</p>}
            <div ref={end} />
          </div>
          <div className="flex gap-2 border-t bg-white p-3">
            <label htmlFor="chat-input" className="sr-only">Your message</label>
            <input
              id="chat-input" value={input} onChange={(e) => setInput(e.target.value)} maxLength={500}
              onKeyDown={(e) => e.key === "Enter" && send(input)} placeholder="Type your question…"
              className="min-h-[44px] flex-1 rounded-xl border border-slate-300 px-3 text-base outline-none focus:border-brand"
            />
            <button onClick={() => send(input)} disabled={loading || !input.trim()} aria-label="Send message"
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-sun text-navy-900 disabled:opacity-50">
              <Send className="h-5 w-5" />
            </button>
          </div>
        </section>
      )}
      <button
        onClick={() => setOpen(!open)} aria-label={open ? "Close chat" : "Open chat"} aria-expanded={open}
        className="fixed bottom-20 right-4 lg:bottom-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-sun text-navy-900 shadow-2xl transition hover:scale-105 sm:right-5"
      >
        {open ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
      </button>
    </>
  );
}
