"use client";

const tabs = [
  { id: "cards", label: "Cards" },
  { id: "voice", label: "Voice Briefing" },
  { id: "chat", label: "Chat" },
  { id: "drilldown", label: "Drilldown" },
];

export default function MarlowStateTabs({
  active,
  onChange,
}: {
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="flex gap-2 mb-8 border-b border-white/[0.08] pb-4">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`px-3 py-2 border-none bg-transparent text-xs font-medium cursor-pointer border-b-2 transition-all duration-[240ms] uppercase tracking-[0.05em]
            ${active === tab.id
              ? "text-[--marlow-accent-violet] border-b-[--marlow-accent-violet]"
              : "text-[--marlow-text-secondary] border-b-transparent hover:text-[--marlow-text-primary]"
            }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
