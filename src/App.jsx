import { useEffect, useRef, useState } from "react";
import MessageBubble from "./components/MessageBubble.jsx";
import ProtocolPanel from "./components/ProtocolPanel.jsx";

const STAGE_COUNT = 6;
const STAGE_INTERVAL_MS = 550;

export default function App() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Готов к работе. Опиши задачу — текст, код, дизайн или что угодно ещё — и я сначала уточню детали, если чего-то не хватает, а затем выдам лучший возможный результат.",
    },
  ]);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState("idle"); // "idle" | number (0..5) | "done"
  const [error, setError] = useState(null);
  const logRef = useRef(null);
  const stageTimer = useRef(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  function startStageAnimation() {
    let stage = 0;
    setStatus(0);
    stageTimer.current = setInterval(() => {
      stage = Math.min(stage + 1, STAGE_COUNT - 1);
      setStatus(stage);
    }, STAGE_INTERVAL_MS);
  }

  function stopStageAnimation(finalState) {
    clearInterval(stageTimer.current);
    setStatus(finalState);
  }

  async function handleSend() {
    const text = input.trim();
    if (!text || status !== "idle" && typeof status === "number") return;

    const nextMessages = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setError(null);
    startStageAnimation();

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Ошибка сервера");

      stopStageAnimation("done");
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch (err) {
      stopStageAnimation("idle");
      setError(err.message);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  const isLoading = typeof status === "number";

  return (
    <div className="deck-texture flex h-screen w-screen bg-hull text-chalk">
      <div className="flex flex-1 flex-col">
        {/* header */}
        <header className="flex items-center justify-between border-b border-line px-6 py-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-signal uppercase">
              Control Deck
            </p>
            <h1 className="font-display text-xl font-semibold text-chalk">
              Elite AI
            </h1>
          </div>
          <span className="rounded-full border border-line px-3 py-1 font-mono text-[10px] text-mist">
            {isLoading ? "обработка…" : "готов"}
          </span>
        </header>

        {/* chat log */}
        <main ref={logRef} className="chat-scroll flex-1 space-y-4 overflow-y-auto px-6 py-6">
          {messages.map((m, i) => (
            <MessageBubble key={i} role={m.role} content={m.content} />
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="max-w-[80%] rounded-2xl rounded-bl-sm border border-line bg-panel px-4 py-3 text-sm text-mist">
                <span className="font-mono text-[10px] tracking-widest text-signal uppercase">
                  Elite AI
                </span>
                <p className="mt-1 animate-pulse">Выполняю протокол проверки…</p>
              </div>
            </div>
          )}
          {error && (
            <div className="rounded-lg border border-alert/40 bg-alert/10 px-4 py-3 text-sm text-alert">
              Ошибка: {error}
            </div>
          )}
        </main>

        {/* input bar */}
        <footer className="border-t border-line px-6 py-4">
          <div className="flex items-end gap-3 rounded-xl border border-line bg-panel px-4 py-3 focus-within:border-signal/60 focus-within:shadow-glow">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Опиши задачу… (Enter — отправить, Shift+Enter — новая строка)"
              rows={1}
              className="max-h-40 flex-1 resize-none bg-transparent text-sm text-chalk placeholder:text-mist focus:outline-none"
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="shrink-0 rounded-lg bg-signal px-4 py-2 font-mono text-xs font-semibold text-hull transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Отправить
            </button>
          </div>
        </footer>
      </div>

      <ProtocolPanel status={status} />
    </div>
  );
}
