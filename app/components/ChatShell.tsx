"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import EvidencePanel from "./EvidencePanel";

type Conv = { id: string; title: string | null; updatedAt: string; _count: { messages: number } };
type Msg = { id: string; role: "user" | "assistant"; content: string; evidenceState?: string | null };

const NOTICE: Record<string, string> = {
  NONE: "No existing literature in your course materials or uploads covers this. The answer below is general knowledge and is not sourced from your recommended reading.",
  USER_ONLY: "No recommended course literature covers this. The answer below is based on your uploaded documents only.",
};

const ERRORS: Record<string, string> = {
  capacity_reached: "WDC Formatt has reached its AI capacity for this period. Please try again later.",
  daily_limit: "You have reached today's message limit. Please come back tomorrow.",
  guardian_pending: "A guardian must approve your account before you can use chat.",
  too_many_conversations: "You have too many chats. Delete an old one to start a new chat.",
  profile_incomplete: "Please complete your profile first.",
};

const stripMarkers = (s: string) =>
  s.replace(/\s*\{(?:INFERENCE|E\d+(?:\s*,\s*E\d+)*)\}\s*/g, " ");

export default function ChatShell({ courses }: { courses: string[] }) {
  const [convs, setConvs] = useState<Conv[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [full, setFull] = useState(false);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const [courseCode, setCourseCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
 const [responseState, setResponseState] = useState("...");
  const needsCourse = courses.length > 0 && !courseCode;

  const loadList = useCallback(async () => {
    const r = await fetch("/api/chat/conversation");
    if (r.ok) setConvs((await r.json()).conversations);
  }, []);
  useEffect(() => { loadList(); }, [loadList]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  function reset() {
    abortRef.current?.abort();
    setBusy(false);
    setError(null);
  }

  async function openConversation(id: string) {
    reset();
    setDrawer(false);
    const r = await fetch(`/api/chat/conversation/${id}`);
    if (!r.ok) return;
    const d = await r.json();
    setActiveId(id);
    setMessages(d.messages);
    setCourseCode(d.courseCode ?? "");
    setRemaining(d.remaining);
    setFull(d.remaining < 2);
  }

  function newChat() {
    reset();
    setDrawer(false);
    setActiveId(null);
    setMessages([]);
    setCourseCode("");
    setRemaining(null);
    setFull(false);
  }

  async function removeConversation(id: string) {
    await fetch(`/api/chat/conversation/${id}`, { method: "DELETE" });
    if (id === activeId) newChat();
    loadList();
  }

  async function send() {
    const text = input.trim();
    if (!text || busy || full) return;
    setInput("");
    setError(null);

    const ctrl = new AbortController();
    abortRef.current = ctrl;
    setBusy(true);
    const tmpA = `tmp-a-${Date.now()}`;
    setMessages((m) => [
      ...m,
      { id: `tmp-u-${Date.now()}`, role: "user", content: text },
      { id: tmpA, role: "assistant", content: "" },
    ]);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text, conversationId: activeId, courseCode }),
      signal: ctrl.signal,
    }).catch(() => null);

    if (!res || !res.ok) {
      const code = res ? (await res.json().catch(() => ({}))).error : "network";
      if (code === "conversation_full") setFull(true);
      setError(
        ERRORS[code] ?? (code === "conversation_full" ? null : "Something went wrong. Please try again.")
      );
      setMessages((m) => m.slice(0, -2));
     // setResponseState("Contextualizing across messages")
      setBusy(false);
      return;
    }

    const convId = res.headers.get("X-Conversation-Id");
    const state = res.headers.get("X-Evidence-State");
    const rem = res.headers.get("X-Messages-Remaining");
    const messageId = res.headers.get("X-Message-Id");
    if (convId && !activeId) setActiveId(convId);
    if (rem !== null) {
      setRemaining(Number(rem));
      setFull(Number(rem) < 2);
    }

    const reader = res.body!.getReader();
    const dec = new TextDecoder();
    let acc = "";
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += dec.decode(value, { stream: true });
        setMessages((m) =>
          m.map((x) => (x.id === tmpA ? { ...x, content: stripMarkers(acc), evidenceState: state } : x))
        );
      }
      if (messageId) setMessages((m) => m.map((x) => (x.id === tmpA ? { ...x, id: messageId } : x)));
    } catch {
      /* stream aborted by switching chats */
    }
    setBusy(false);
    loadList();
  }

  return (
    <div className="relative flex h-dvh w-full overflow-hidden bg-brand-paper text-brand-taupe">
      {drawer && (
        <div
          className="fixed inset-0 z-30 bg-brand-umber/40 md:hidden"
          onClick={() => setDrawer(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 max-w-[85vw] flex-col border-r border-brand-sand bg-brand-paper p-3 transition-transform duration-200 md:static md:z-auto md:w-64 md:max-w-none md:translate-x-0 ${
          drawer ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          onClick={newChat}
          className="mb-3 rounded-xl bg-brand-taupe px-3 py-3 text-sm font-bold text-brand-paper transition-colors hover:bg-brand-umber md:py-2"
        >
          ＋ New chat
        </button>
        <ul className="flex-1 space-y-1 overflow-y-auto">
          {convs.map((c) => (
            <li
              key={c.id}
              className={`group flex items-center justify-between rounded-lg px-3 py-3 text-sm md:py-2 ${
                c.id === activeId ? "bg-brand-sand" : "hover:bg-brand-sand/60"
              }`}
            >
              <button onClick={() => openConversation(c.id)} className="flex-1 truncate text-left">
                {c.title ?? "Untitled chat"}
              </button>
              <button
                onClick={() => removeConversation(c.id)}
                aria-label="Delete chat"
                className="ml-2 px-1 text-lg leading-none text-brand-stone md:opacity-0 md:group-hover:opacity-100"
              >
                ×
              </button>
            </li>
          ))}
          {!convs.length && <li className="px-3 py-2 text-xs text-brand-stone">No chats yet.</li>}
        </ul>
      </aside>

      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-2 border-b border-brand-sand px-3 py-2 md:px-6">
          <button
            onClick={() => setDrawer(true)}
            aria-label="Open chats"
            className="rounded-lg px-2 py-1 text-xl text-brand-taupe md:hidden"
          >
            ☰
          </button>
          <div className="min-w-0 flex-1">
            {activeId ? (
              <p className="truncate text-sm font-bold">
                {courseCode ? `📘 ${courseCode}` : "⚠️ No course · uploads only"}
              </p>
            ) : courses.length > 0 ? (
              <select
                value={courseCode}
                onChange={(e) => setCourseCode(e.target.value)}
                className="w-full max-w-xs rounded-lg border border-brand-sand bg-brand-paper px-2 py-2 text-base text-brand-taupe outline-none focus:border-brand-gold md:py-1 md:text-sm"
              >
                <option value="">Choose a course</option>
                {courses.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            ) : (
              <p className="text-sm font-bold">New chat</p>
            )}
          </div>
          <button
            onClick={newChat}
            aria-label="New chat"
            className="rounded-lg bg-brand-taupe px-3 py-1 text-lg font-bold text-brand-paper md:hidden"
          >
            ＋
          </button>
        </header>

        {needsCourse && !activeId && messages.length > 0 && (
          <p className="border-b border-brand-gold/40 bg-brand-sand px-3 py-2 text-xs text-brand-umber md:px-6">
            <strong>⚠️ No course selected.</strong> Answers will use only your uploaded documents.
          </p>
        )}

        <div className="flex-1 overflow-y-auto px-3 py-4 md:px-6">
          {messages.length === 0 ? (
            <div className="mx-auto flex h-full max-w-sm flex-col items-center justify-center text-center">
              <span className="text-5xl" aria-hidden="true">{needsCourse ? "⚠️" : "📚"}</span>
              <p className="mt-3 text-base font-bold text-brand-taupe">
                {needsCourse ? "Choose a course to begin" : "Ask about your course literature"}
              </p>
              <p className="mt-1 text-sm text-brand-stone">
                {needsCourse
                  ? "Pick a course above to search its recommended reading. Without one, only your own uploads are searched."
                  : "Answers come from your recommended reading and your uploads, with citations."}
              </p>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl space-y-4">
              {messages.map((m) => (
                <div key={m.id} className={m.role === "user" ? "text-right" : ""}>
                  {m.role === "assistant" && m.evidenceState && NOTICE[m.evidenceState] && (
                    <p className="mb-2 rounded-xl border border-brand-gold/40 bg-brand-sand px-3 py-2 text-left text-xs text-brand-umber">
                      {NOTICE[m.evidenceState]}
                    </p>
                  )}
                  <p
                    className={`inline-block max-w-[92%] whitespace-pre-wrap break-words rounded-2xl px-4 py-2 text-left text-sm md:max-w-[80%] ${
                      m.role === "user"
                        ? "bg-brand-taupe text-brand-paper"
                        : "bg-brand-sand text-brand-taupe"
                    }`}
                  >
                    {m.content || (busy ? "…" : "")}
                  </p>
                  {m.role === "assistant" &&
                    !busy &&
                    !m.id.startsWith("tmp") &&
                    (m.evidenceState === "GROUNDED" || m.evidenceState === "USER_ONLY") && (
                      <div className="text-left">
                        <EvidencePanel url={`/api/chat/messages/${m.id}/citations`} />
                      </div>
                    )}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>
          )}
        </div>

        <div className="border-t border-brand-sand bg-brand-paper px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:px-6">
          {error && <p className="mb-2 text-xs text-destructive">{error}</p>}
          {full && (
            <p className="mb-2 rounded-xl border border-brand-gold/40 bg-brand-sand px-3 py-2 text-xs text-brand-umber">
              This chat has reached its limit.{" "}
              <button onClick={newChat} className="font-bold underline">Start a new chat</button> to continue.
            </p>
          )}
          {remaining !== null && remaining <= 6 && !full && (
            <p className="mb-2 text-xs text-brand-stone">{remaining} messages left in this chat.</p>
          )}
          <div className="mx-auto flex max-w-3xl items-end gap-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && window.matchMedia("(min-width: 768px)").matches) {
                  e.preventDefault();
                  send();
                }
              }}
              disabled={busy || full}
              rows={2}
              maxLength={2000}
              placeholder="Ask about your course literature or uploads"
              className="min-w-0 flex-1 resize-none rounded-xl border border-brand-sand bg-brand-paper p-3 text-base text-brand-taupe outline-none placeholder:text-brand-stone focus:border-brand-gold disabled:opacity-60 md:text-sm"
            />
            <button
              onClick={send}
              disabled={busy || full || !input.trim()}
              className="rounded-xl bg-brand-taupe px-4 py-3 text-sm font-bold text-brand-paper transition-colors hover:bg-brand-umber disabled:opacity-40"
            >
              Send
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}