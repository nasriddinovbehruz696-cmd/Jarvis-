export default function MessageBubble({ role, content }) {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 whitespace-pre-wrap break-words text-sm leading-relaxed ${
          isUser
            ? "bg-signal/15 border border-signal/30 text-chalk rounded-br-sm"
            : "bg-panel border border-line text-chalk rounded-bl-sm"
        }`}
      >
        {!isUser && (
          <p className="font-mono text-[10px] tracking-widest text-signal uppercase mb-1">
            Elite AI
          </p>
        )}
        {content}
      </div>
    </div>
  );
}
