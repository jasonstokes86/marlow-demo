"use client";

const agentTasks = [
  {
    name: "Sage",
    pip: "from-[#a3d9b1] to-[#7dd3a8]",
    detail: "3 SEO briefs from striking-distance keywords",
    status: "review" as const,
    statusText: "Awaiting review",
    action: "Open",
  },
  {
    name: "Max",
    pip: "from-[#e8b87d] to-[#d49963]",
    detail: "Auditing PMax — found £312/wk wasted on 4 search terms",
    status: "running" as const,
    statusText: "Running · 3 min",
  },
  {
    name: "Coco",
    pip: "from-[#c5b3ff] to-[#b8a4ff]",
    detail: "Cart-page audit · 2 friction points · variants drafted",
    status: "done" as const,
    statusText: "Ready to read",
    action: "Open",
  },
  {
    name: "Ozzie",
    pip: "from-[#b0b0b8] to-[#80808a]",
    detail: "Daily refresh · GA4 · Shopify · Klaviyo · GSC",
    status: "done" as const,
    statusText: "Done · 4:12am",
  },
];

const timeline = [
  { time: "8:14pm", content: "<b>+12 orders</b> in 30 min — Holly story driving" },
  { time: "4:02pm", content: "<b>Holly story live</b> · Cotton Block Print Dress" },
  { time: "2:30pm", content: '<b>Klaviyo flow</b> "VIP early access" · 24% open' },
  { time: "11:08am", content: "Linen Trouser <b>sold out</b>" },
  { time: "9:22am", content: "PMax weekly budget refresh" },
];

const connections = [
  { name: "Shopify", status: "4m ago", ok: true },
  { name: "GA4", status: "18m ago", ok: true },
  { name: "Klaviyo", status: "6m ago", ok: true },
  { name: "Google Ads", status: "delayed · 2h", ok: false },
  { name: "Search Console", status: "today", ok: true },
];

function StatusDot({ status }: { status: string }) {
  const colors: Record<string, string> = {
    running: "bg-[--marlow-accent-violet] animate-[pulse_2.4s_infinite]",
    review: "bg-[--marlow-semantic-amber]",
    done: "bg-[--marlow-semantic-green]",
    queued: "bg-[--marlow-text-quiet]",
  };
  return <span className={`w-1.5 h-1.5 rounded-full ${colors[status] || colors.queued}`} />;
}

export default function MarlowRail() {
  return (
    <aside className="w-[320px] border-l border-white/[0.07] p-6 px-5 sticky top-0 h-screen overflow-y-auto [&::-webkit-scrollbar]:w-0">
      {/* AI Team */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[--marlow-semantic-green] animate-[pulse_2.4s_infinite]" />
          <span className="text-[11.5px] uppercase tracking-[0.12em] text-[--marlow-text-tertiary] font-semibold">
            AI team
          </span>
        </div>

        <div className="flex flex-col gap-2">
          {agentTasks.map((task) => (
            <div
              key={task.name}
              className="p-3 bg-white/[0.04] border border-white/[0.07] rounded-[14px] cursor-pointer transition-all duration-200 hover:border-white/[0.12] backdrop-blur-[16px]"
            >
              <div className="flex items-start gap-3">
                <span className={`w-[22px] h-[22px] rounded-full bg-gradient-to-br ${task.pip} flex-shrink-0 relative`}>
                  <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.4),transparent_50%)]" />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-[12.5px] mb-[2px] tracking-[-0.005em]">{task.name}</div>
                  <div className="text-[--marlow-text-secondary] text-xs leading-[1.45]">{task.detail}</div>
                  <div className="mt-2 flex items-center gap-1.5 text-[11px]">
                    <StatusDot status={task.status} />
                    <span className="text-[--marlow-text-tertiary] font-medium">{task.statusText}</span>
                    {task.action && (
                      <span className="ml-auto text-[--marlow-accent-violet] font-medium text-[11px] cursor-pointer">
                        {task.action}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[11.5px] uppercase tracking-[0.12em] text-[--marlow-text-tertiary] font-semibold">
            Yesterday
          </span>
        </div>
        <div className="flex flex-col">
          {timeline.map((item, i) => (
            <div
              key={i}
              className={`flex gap-3 py-2 ${i < timeline.length - 1 ? "border-b border-white/[0.07]" : ""}`}
            >
              <div className="tnum text-[11px] text-[--marlow-text-quiet] flex-shrink-0 w-12 pt-[1px] font-medium">
                {item.time}
              </div>
              <div
                className="text-[12.5px] text-[--marlow-text-secondary] leading-[1.5] [&_b]:text-[--marlow-text-primary] [&_b]:font-medium"
                dangerouslySetInnerHTML={{ __html: item.content }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Connections */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[11.5px] uppercase tracking-[0.12em] text-[--marlow-text-tertiary] font-semibold">
            Connections
          </span>
        </div>
        {connections.map((conn) => (
          <div key={conn.name} className="flex justify-between items-center py-1.5 text-[12.5px]">
            <span className="text-[--marlow-text-secondary] font-medium">{conn.name}</span>
            <span className={`flex items-center gap-1.5 text-[11px] ${conn.ok ? "text-[--marlow-text-tertiary]" : "text-[--marlow-semantic-amber]"}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${conn.ok ? "bg-[--marlow-semantic-green]" : "bg-[--marlow-semantic-amber]"}`} />
              {conn.status}
            </span>
          </div>
        ))}
      </div>
    </aside>
  );
}
