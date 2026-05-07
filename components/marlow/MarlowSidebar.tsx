"use client";

import { useState } from "react";

interface NavItem {
  name: string;
  icon: string;
  active?: boolean;
  badge?: string;
  tail?: string;
}

const navSections: { label: string; items: NavItem[] }[] = [
  {
    label: "For you",
    items: [
      { name: "Today", icon: "sun", active: true },
      { name: "Chat", icon: "chat", badge: "3" },
      { name: "Live", icon: "pulse" },
    ],
  },
  {
    label: "Workspace",
    items: [
      { name: "Reports", icon: "grid" },
      { name: "Customers", icon: "users" },
      { name: "Audiences", icon: "layers" },
      { name: "Pricing Lab", icon: "box", tail: "new" },
    ],
  },
];

const agents = [
  { name: "Sage", role: "SEO", color: "from-[#a3d9b1] to-[#7dd3a8]" },
  { name: "Max", role: "Ads", color: "from-[#e8b87d] to-[#d49963]" },
  { name: "Coco", role: "CRO", color: "from-[#c5b3ff] to-[#b8a4ff]" },
  { name: "Ozzie", role: "Ops", color: "from-[#b0b0b8] to-[#80808a]" },
];

function NavIcon({ type }: { type: string }) {
  const cls = "w-4 h-4 opacity-70 flex-shrink-0";
  switch (type) {
    case "sun":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v1.5M12 19.5V21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M3 12h1.5M19.5 12H21M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      );
    case "chat":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      );
    case "pulse":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      );
    case "grid":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="3" /><path d="M9 3v18M3 9h18" />
        </svg>
      );
    case "users":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "layers":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" />
        </svg>
      );
    case "box":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3h18v18H3z" /><path d="M9 9h6v6H9z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function MarlowSidebar({
  activeNav,
  onNavChange,
}: {
  activeNav: string;
  onNavChange: (name: string) => void;
}) {
  return (
    <aside className="w-[244px] flex flex-col gap-8 p-6 px-4 sticky top-0 h-screen overflow-y-auto [&::-webkit-scrollbar]:w-0">
      {/* Brand */}
      <div className="flex items-center gap-3 px-2 py-1">
        <div className="w-[30px] h-[30px] rounded-[9px] bg-gradient-to-br from-[#b8a4ff] to-[#7e6cff] shadow-[0_4px_12px_rgba(126,108,255,0.25),inset_0_1px_0_rgba(255,255,255,0.3)] relative">
          <div className="absolute inset-[1px] rounded-[8px] bg-gradient-to-b from-transparent via-transparent to-black/15" />
        </div>
        <div>
          <div className="font-semibold text-[15px] tracking-[-0.015em] leading-tight text-[--marlow-text-primary]">Eastside</div>
          <div className="text-[11.5px] text-[--marlow-text-tertiary] mt-[1px]">Aspiga · UK</div>
        </div>
      </div>

      {/* Nav sections */}
      {navSections.map((section) => (
        <div key={section.label} className="flex flex-col gap-[1px]">
          <div className="text-[10.5px] uppercase tracking-[0.10em] text-[--marlow-text-quiet] px-3 mb-2 font-semibold">
            {section.label}
          </div>
          {section.items.map((item) => (
            <button
              key={item.name}
              onClick={() => onNavChange(item.name)}
              className={`flex items-center gap-3 py-[7px] px-3 rounded-[9px] text-[13.5px] cursor-pointer transition-all duration-180 relative text-left w-full
                ${activeNav === item.name
                  ? "text-[--marlow-text-primary] bg-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.07)]"
                  : "text-[--marlow-text-secondary] hover:text-[--marlow-text-primary] hover:bg-white/[0.04]"
                }`}
            >
              {activeNav === item.name && (
                <span className="absolute left-0 top-1/2 -translate-x-3 -translate-y-1/2 w-[3px] h-4 rounded-sm bg-[--marlow-accent-violet] shadow-[0_0_12px_rgba(184,164,255,0.18)]" />
              )}
              <NavIcon type={item.icon} />
              {item.name}
              {item.badge && (
                <span className="ml-auto text-[10.5px] text-[--marlow-text-quiet] font-medium flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[--marlow-accent-violet] shadow-[0_0_8px_rgba(184,164,255,0.18)]" />
                  {item.badge}
                </span>
              )}
              {item.tail && (
                <span className="ml-auto text-[10.5px] text-[--marlow-accent-violet] font-medium">{item.tail}</span>
              )}
            </button>
          ))}
        </div>
      ))}

      {/* AI Team */}
      <div className="flex flex-col gap-[1px]">
        <div className="text-[10.5px] uppercase tracking-[0.10em] text-[--marlow-text-quiet] px-3 mb-2 font-semibold">
          AI Team
        </div>
        {agents.map((agent) => (
          <button
            key={agent.name}
            className="flex items-center gap-3 py-[7px] px-3 rounded-[9px] text-[13.5px] text-[--marlow-text-secondary] hover:text-[--marlow-text-primary] hover:bg-white/[0.04] transition-all duration-180 cursor-pointer text-left w-full"
          >
            <span className={`w-[18px] h-[18px] rounded-full bg-gradient-to-br ${agent.color} flex-shrink-0 relative`}>
              <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.4),transparent_50%)]" />
            </span>
            {agent.name}
            <span className="ml-auto text-[10.5px] text-[--marlow-text-quiet] font-medium">{agent.role}</span>
          </button>
        ))}
      </div>

      {/* Merchant card */}
      <div className="mt-auto p-3 border border-white/[0.07] rounded-[14px] bg-white/[0.04] backdrop-blur-[20px] flex items-center gap-3">
        <div className="w-[34px] h-[34px] rounded-full bg-gradient-to-br from-[#f0a878] to-[#d97962] flex items-center justify-center text-xs font-semibold text-white shadow-[0_2px_8px_rgba(0,0,0,0.3)]">
          SH
        </div>
        <div className="min-w-0">
          <div className="text-[13px] font-medium leading-tight">Sarah Holloway</div>
          <div className="text-[11px] text-[--marlow-text-tertiary] mt-[2px]">Marketing · Aspiga</div>
        </div>
      </div>
    </aside>
  );
}
