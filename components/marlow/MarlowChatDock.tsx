"use client";

const suggestions = [
  "What changed yesterday?",
  "Show my best customers",
  "Draft a weekend promo",
];

export default function MarlowChatDock() {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-[680px] z-50 px-6">
      <div className="flex gap-1.5 mb-3 flex-wrap justify-center">
        {suggestions.map((s) => (
          <button
            key={s}
            className="px-3 py-1.5 bg-[rgba(15,15,18,0.7)] backdrop-blur-[24px] border border-white/[0.07] rounded-full text-xs text-[--marlow-text-secondary] cursor-pointer transition-all duration-180 hover:text-[--marlow-text-primary] hover:border-[--marlow-accent-violet] hover:bg-[rgba(184,164,255,0.08)]"
          >
            {s}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2 py-2 px-2 pl-4 bg-[rgba(15,15,18,0.72)] backdrop-blur-[28px] border border-white/[0.12] rounded-full shadow-[0_12px_40px_rgba(0,0,0,0.45),0_2px_6px_rgba(0,0,0,0.35)] relative"
        style={{ animation: "dockSlideUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)" }}
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/[0.05] to-transparent pointer-events-none" />
        <div className="w-[22px] h-[22px] rounded-full bg-gradient-to-br from-[--marlow-accent-violet] to-[--marlow-accent-violet-deep] flex-shrink-0 shadow-[0_0_12px_rgba(184,164,255,0.18)]" />
        <input
          type="text"
          placeholder="Ask Marlow..."
          className="flex-1 bg-transparent border-none text-sm py-2 px-1 text-[--marlow-text-primary] outline-none placeholder:text-[--marlow-text-quiet] tracking-[-0.005em]"
          readOnly
        />
        <span className="text-[10.5px] text-[--marlow-text-tertiary] px-1.5 py-[3px] bg-white/[0.06] rounded-[5px] border border-white/[0.07] font-mono mr-1">
          ⌘K
        </span>
        <button className="w-[34px] h-[34px] rounded-full bg-white/[0.06] border-none text-[--marlow-text-secondary] cursor-pointer flex items-center justify-center transition-all duration-180 hover:bg-white/[0.08] hover:text-[--marlow-text-primary] flex-shrink-0">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="9" y="2" width="6" height="11" rx="3" />
            <path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3" />
          </svg>
        </button>
        <button className="w-[34px] h-[34px] rounded-full bg-gradient-to-b from-[--marlow-accent-violet] to-[--marlow-accent-violet-deep] text-white cursor-pointer flex items-center justify-center transition-all duration-180 hover:scale-105 flex-shrink-0 shadow-[0_2px_8px_rgba(126,108,255,0.3)] border-none">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>
    </div>
  );
}
