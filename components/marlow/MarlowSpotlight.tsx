"use client";

import { useState, useEffect, useRef } from "react";

const allResults = [
  { title: "Today", meta: "Main dashboard" },
  { title: "Chat with Sage", meta: "SEO expert" },
  { title: "Chat with Max", meta: "Ads expert" },
  { title: "Reports", meta: "Analytics & insights" },
  { title: "Pricing Lab", meta: "Experimental pricing" },
  { title: "Customers", meta: "Customer database" },
  { title: "Linen Trousers", meta: "Product deep-dive" },
  { title: "Instagram Campaign", meta: "Recent performance" },
  { title: "Holly Influencer", meta: "Top performer this quarter" },
  { title: "Revenue Dashboard", meta: "7-day breakdown" },
];

export default function MarlowSpotlight({
  active,
  onClose,
}: {
  active: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (active) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [active]);

  if (!active) return null;

  const filtered = query
    ? allResults.filter(
        (r) =>
          r.title.toLowerCase().includes(query.toLowerCase()) ||
          r.meta.toLowerCase().includes(query.toLowerCase())
      )
    : allResults.slice(0, 5);

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-start justify-center z-[999] pt-20 backdrop-blur-[4px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-[90%] max-w-[500px] bg-[--marlow-bg-layer-2] border border-white/[0.12] rounded-xl overflow-hidden shadow-[0_24px_48px_rgba(0,0,0,0.4)]"
        style={{ animation: "spotlightBounce 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)" }}
      >
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search dashboards, insights, team..."
          className="w-full p-4 bg-transparent border-none border-b border-white/[0.08] text-base text-[--marlow-text-primary] outline-none placeholder:text-[--marlow-text-quiet] font-[inherit]"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
        />
        <div className="max-h-[300px] overflow-y-auto">
          {filtered.map((result) => (
            <div
              key={result.title}
              className="px-4 py-3 cursor-pointer transition-colors duration-[240ms] border-b border-white/[0.04] flex flex-col gap-1 hover:bg-white/[0.06]"
              onClick={onClose}
            >
              <div className="text-[13px] text-[--marlow-text-primary] font-medium">{result.title}</div>
              <div className="text-[11px] text-[--marlow-text-quiet]">{result.meta}</div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="px-4 py-6 text-center text-sm text-[--marlow-text-quiet]">
              No results found
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
