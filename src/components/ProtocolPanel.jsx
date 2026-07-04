const STAGES = [
  { id: "think", label: "Разбор задачи", hint: "анализ запроса" },
  { id: "clarify", label: "Проверка пробелов", hint: "нужны ли уточнения" },
  { id: "compare", label: "Сравнение решений", hint: "выбор лучшего" },
  { id: "improve", label: "Улучшение идеи", hint: "не просто выполнить" },
  { id: "verify", label: "Проверка ошибок", hint: "финальная сверка" },
  { id: "deliver", label: "Готовый результат", hint: "выдача ответа" },
];

/**
 * activeIndex: -1 = idle, 0..5 = which stage is currently lit while loading,
 * "done" = all stages complete (response delivered)
 */
export default function ProtocolPanel({ status }) {
  const isIdle = status === "idle";
  const isDone = status === "done";
  const activeIndex = typeof status === "number" ? status : -1;

  return (
    <aside className="hidden lg:flex lg:flex-col w-72 shrink-0 border-l border-line bg-panel/60 p-5">
      <div className="mb-5">
        <p className="font-mono text-[11px] tracking-[0.2em] text-mist uppercase">
          Протокол
        </p>
        <h2 className="font-display text-chalk text-lg font-semibold mt-1">
          Elite AI Deck
        </h2>
      </div>

      <ol className="space-y-3">
        {STAGES.map((stage, i) => {
          const isActive = activeIndex === i;
          const isPast = isDone || activeIndex > i;
          return (
            <li
              key={stage.id}
              className={`flex items-start gap-3 rounded-lg border px-3 py-2 transition-colors duration-300 ${
                isActive
                  ? "border-signal/60 bg-signal/10 shadow-glow"
                  : isPast
                  ? "border-line bg-panel"
                  : "border-line/60 bg-transparent opacity-50"
              }`}
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] ${
                  isActive
                    ? "bg-signal text-hull animate-pulse"
                    : isPast
                    ? "bg-signal/80 text-hull"
                    : "bg-line text-mist"
                }`}
              >
                {isPast ? "✓" : i + 1}
              </span>
              <div>
                <p className="font-display text-sm text-chalk leading-tight">
                  {stage.label}
                </p>
                <p className="font-mono text-[10px] text-mist mt-0.5">
                  {stage.hint}
                </p>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-auto pt-5 border-t border-line">
        <p className="font-mono text-[10px] text-mist leading-relaxed">
          {isIdle
            ? "Ожидание запроса…"
            : isDone
            ? "Все проверки пройдены."
            : "Выполняется протокол проверки качества…"}
        </p>
      </div>
    </aside>
  );
}
