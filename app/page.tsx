"use client";

import { useState, useEffect } from "react";
import MarlowSidebar from "@/components/marlow/MarlowSidebar";
import MarlowRail from "@/components/marlow/MarlowRail";
import MarlowGreeting from "@/components/marlow/MarlowGreeting";
import MarlowStateTabs from "@/components/marlow/MarlowStateTabs";
import MarlowCard, { CardData } from "@/components/marlow/MarlowCard";
import MarlowButton from "@/components/marlow/MarlowButton";
import MarlowChatDock from "@/components/marlow/MarlowChatDock";
import MarlowVoiceOverlay from "@/components/marlow/MarlowVoiceOverlay";
import MarlowSpotlight from "@/components/marlow/MarlowSpotlight";

const cards: CardData[] = [
  {
    variant: "good",
    badge: "Good news",
    time: "Since yesterday 4pm",
    metric: "£8,420",
    headline: 'Best Tuesday in six weeks. <span class="tnum" style="color: var(--marlow-semantic-green); font-weight: 600;">£8,420</span>, up 34%.',
    narrative:
      "Holly's Instagram story on the <b>Cotton Block Print Dress</b> at 4pm drove the spike — <b>£2,100 in the next six hours</b>. Biggest single-influencer day this quarter. Her audience is buying at <b>full price</b>, and 30-day repurchase from her referrals is your highest of any channel.",
    sparkColor: "#7dd3a8",
    sparkPoints:
      "M0,48 C40,46 80,48 120,42 C160,36 200,38 240,34 C280,32 320,30 360,32 C400,28 440,20 480,10 C500,7 520,11 540,7 L600,4",
    sparkAnnotation: "Tue 4pm — Holly story",
    actions: [
      { label: "Brief Matt", variant: "primary" },
      { label: "Thank Holly", variant: "secondary" },
      { label: "See breakdown", variant: "ghost" },
    ],
  },
  {
    variant: "caution",
    badge: "Needs a call",
    time: "Building since Monday",
    metric: "Linen Trouser",
    headline: 'Linen Trouser stockout is bleeding <span class="tnum" style="color: var(--marlow-semantic-amber); font-weight: 600;">~£1,380</span> this week.',
    narrative:
      "47 people hit a sold-out PDP yesterday, up from 12 on Saturday. Alex's email from <b>March 14</b> said restock <b>May 12</b> — five days away. I can chase, or set a waitlist.",
    sparkColor: "#e8b87d",
    sparkPoints:
      "M0,40 C40,38 80,36 120,34 C160,30 200,28 240,26 C280,22 320,18 360,20 C400,24 440,30 480,36 C520,42 560,48 600,52",
    actions: [
      { label: "Draft email to Alex", variant: "primary" },
      { label: "Add waitlist signup", variant: "secondary" },
      { label: "Remind me May 12", variant: "ghost" },
    ],
  },
  {
    variant: "info",
    badge: "Found by Sage",
    time: "Reviewed at 06:38",
    metric: "+34 Keywords",
    headline: 'Three keywords could add <span class="tnum" style="color: var(--marlow-accent-violet); font-weight: 600;">£4.2k</span> a year.',
    narrative:
      '<b>"linen co-ord set"</b>, <b>"holiday dresses uk"</b>, and <b>"block print midi dress"</b> are sitting in positions 11–14 with healthy intent. Thirty minutes of on-page work each. Sage drafted briefs.',
    sparkColor: "#b8a4ff",
    sparkPoints:
      "M0,52 C40,48 80,44 120,40 C160,36 200,32 240,28 C280,24 320,20 360,18 C400,16 440,14 480,12 C520,10 560,8 600,6",
    actions: [
      { label: "Review Sage's briefs", variant: "primary" },
      { label: "Not this week", variant: "ghost" },
    ],
  },
  {
    variant: "info",
    badge: "From Max",
    time: "Last hour",
    metric: "+£1,240",
    headline: 'New audience doing <span class="tnum" style="color: var(--marlow-accent-violet); font-weight: 600;">3.2x ROAS</span>. Room to scale.',
    narrative:
      "New audience (Female, 25-34, Fashion Interest) hitting 3.2x ROAS. Scaling budget by 40% recommended — room to 5x cap. This cohort's <b>add-to-cart rate is 2x</b> your average.",
    sparkColor: "#b8a4ff",
    sparkPoints:
      "M0,50 C40,46 80,42 120,38 C160,34 200,30 240,26 C280,22 320,18 360,14 C400,12 440,10 480,8 C520,6 560,5 600,4",
    actions: [
      { label: "Scale Campaign", variant: "primary" },
      { label: "Review Cohort", variant: "secondary" },
    ],
  },
];

const evidenceTiles = [
  { label: "7d Revenue", value: "£52,140", delta: "↗ 12%", up: true },
  { label: "Conversion", value: "2.34%", delta: "↗ +0.18 pts", up: true },
  { label: "AOV", value: "£104", delta: "— flat", up: null },
  { label: "Sessions", value: "21,381", delta: "↘ 3%", up: false },
];

function CardsState() {
  return (
    <>
      {cards.map((card, i) => (
        <MarlowCard key={i} card={card} delay={0.1 + i * 0.1} />
      ))}

      {/* Section: Or ask */}
      <div className="flex items-center gap-3 mt-12 mb-4">
        <span className="text-xs uppercase tracking-[0.12em] text-[--marlow-text-tertiary] font-semibold">Or ask</span>
        <span className="flex-1 h-px bg-gradient-to-r from-white/[0.07] to-transparent" />
      </div>
      <div className="flex flex-wrap gap-2 mb-8">
        {["How's revenue tracking vs target?", "Returns last week", "Latest Klaviyo flow", "Build a high-LTV audience"].map((chip) => (
          <button key={chip} className="px-3.5 py-2 bg-white/[0.04] border border-white/[0.07] rounded-full text-[13px] text-[--marlow-text-secondary] cursor-pointer transition-all duration-180 backdrop-blur-[12px] hover:text-[--marlow-text-primary] hover:border-[--marlow-accent-violet] hover:bg-[rgba(184,164,255,0.08)]">
            {chip}
          </button>
        ))}
      </div>

      {/* Evidence strip */}
      <div className="flex items-center gap-3 mb-4">
        <span className="text-xs uppercase tracking-[0.12em] text-[--marlow-text-tertiary] font-semibold">For reference</span>
        <span className="flex-1 h-px bg-gradient-to-r from-white/[0.07] to-transparent" />
      </div>
      <div className="grid grid-cols-4 gap-3">
        {evidenceTiles.map((tile) => (
          <div key={tile.label} className="p-4 pb-3 bg-white/[0.04] border border-white/[0.07] rounded-[14px] cursor-pointer transition-all duration-200 backdrop-blur-[16px] hover:border-white/[0.12] hover:-translate-y-px">
            <div className="text-[10.5px] text-[--marlow-text-quiet] uppercase tracking-[0.10em] mb-2 font-semibold">{tile.label}</div>
            <div className="text-[22px] font-medium tracking-[-0.02em] text-[--marlow-text-primary] tnum leading-[1.1]">{tile.value}</div>
            <div className={`text-[11px] mt-1 tnum ${tile.up === true ? "text-[--marlow-semantic-green]" : tile.up === false ? "text-[--marlow-semantic-critical]" : "text-[--marlow-text-tertiary]"}`}>
              {tile.delta}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function VoiceState({ onStart }: { onStart: () => void }) {
  return (
    <div className="p-8 bg-white/[0.04] border border-white/[0.07] rounded-[20px] text-center backdrop-blur-[20px]">
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[--marlow-accent-violet] to-[--marlow-accent-violet-deep] mx-auto mb-6 flex items-center justify-center shadow-[0_8px_32px_rgba(126,108,255,0.3)]">
        <div className="flex items-center gap-[2px] h-[20px]">
          {[6, 12, 8, 14, 6].map((h, i) => (
            <span key={i} className="w-[2px] bg-white/85 rounded-sm" style={{
              height: `${h}px`,
              animation: "waveAnimate 1.4s ease-in-out infinite",
              animationDelay: `${i * 0.15}s`,
            }} />
          ))}
        </div>
      </div>
      <h3 className="text-xl font-medium text-[--marlow-text-primary] mb-2">Voice Briefing</h3>
      <p className="text-sm text-[--marlow-text-secondary] mb-6 max-w-sm mx-auto">
        Marlow will summarize your priorities, highlight what changed, and suggest actions — all in under 2 minutes.
      </p>
      <MarlowButton variant="primary" onClick={onStart}>Start Briefing</MarlowButton>
    </div>
  );
}

function ChatState() {
  const messages = [
    { from: "sage", text: "Linen Trousers are 6 keywords away from top 10. I've drafted a content refresh. Want to review?" },
    { from: "user", text: "Yes, send me the draft." },
    { from: "sage", text: "Done. I've also flagged: stock check shows 847 units left. At current burn rate, that's 3 days to zero. Want me to draft an email to your supplier?" },
    { from: "user", text: "Yes please, and CC Sarah on the email." },
    { from: "sage", text: "Email drafted and ready for your review. I included the demand forecast chart and recommended a 2,000 unit reorder based on your Q2 sales trajectory." },
  ];

  return (
    <div>
      <div className="flex flex-col gap-4 mb-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`px-4 py-3 rounded-lg text-[13px] leading-[1.5] ${
              msg.from === "user"
                ? "bg-white/[0.04] border-l-[3px] border-l-[--marlow-accent-violet] ml-auto max-w-[70%] text-[--marlow-text-primary]"
                : "bg-[rgba(125,211,168,0.08)] border-l-[3px] border-l-[--marlow-semantic-green]"
            }`}
          >
            {msg.from !== "user" && (
              <div className="text-xs text-[--marlow-text-secondary] mb-1 font-medium capitalize">{msg.from}</div>
            )}
            <div className="text-[--marlow-text-primary]">{msg.text}</div>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Message Sage, Max, Coco, Ozzie..."
          className="flex-1 bg-white/[0.06] border border-white/[0.12] rounded-lg px-3 py-2 text-[13px] text-[--marlow-text-primary] outline-none placeholder:text-[--marlow-text-quiet] focus:border-[--marlow-accent-violet]"
          readOnly
        />
      </div>
    </div>
  );
}

function DrilldownState() {
  const kpis = [
    { label: "Current Stock", value: "847 units", color: "text-[--marlow-semantic-amber]" },
    { label: "Daily Burn", value: "280 units/day", color: "text-[--marlow-text-primary]" },
    { label: "Days to Zero", value: "3 days", color: "text-[--marlow-semantic-critical]" },
    { label: "Forecasted Lost Sales", value: "£14,200", color: "text-[--marlow-semantic-critical]" },
  ];

  return (
    <div className="p-6 bg-white/[0.04] border border-white/[0.07] rounded-[20px] backdrop-blur-[20px]">
      <h3 className="text-lg font-medium text-[--marlow-text-primary] mb-2">Linen Trousers Deep Dive</h3>
      <p className="text-sm text-[--marlow-text-secondary] mb-6">Real-time stock and demand analysis</p>
      <div className="grid grid-cols-2 gap-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="p-4 bg-white/[0.04] border border-white/[0.07] rounded-[14px]">
            <div className="text-[10.5px] text-[--marlow-text-quiet] uppercase tracking-[0.10em] mb-2 font-semibold">{kpi.label}</div>
            <div className={`text-[28px] font-medium tnum ${kpi.color}`}>{kpi.value}</div>
          </div>
        ))}
      </div>
      <div className="mt-6 flex gap-2">
        <MarlowButton variant="primary">Reorder Now</MarlowButton>
        <MarlowButton variant="secondary">Set Pre-order Page</MarlowButton>
        <MarlowButton variant="ghost">Export Data</MarlowButton>
      </div>
    </div>
  );
}

export default function Home() {
  const [activeNav, setActiveNav] = useState("Today");
  const [activeTab, setActiveTab] = useState("cards");
  const [voiceActive, setVoiceActive] = useState(false);
  const [spotlightActive, setSpotlightActive] = useState(false);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSpotlightActive((prev) => !prev);
      }
      if (e.key === "Escape") {
        setSpotlightActive(false);
        setVoiceActive(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="relative z-[2] grid grid-cols-[244px_minmax(0,1fr)_320px] min-h-screen max-w-[1640px] mx-auto">
      <MarlowSidebar activeNav={activeNav} onNavChange={setActiveNav} />

      <main className="pt-12 pb-60 px-10 max-w-[720px] w-full mx-auto">
        {/* Meta strip */}
        <div className="flex items-center gap-3 mb-8 text-[--marlow-text-quiet] text-[11.5px] tracking-[0.04em] uppercase font-medium">
          <span>Tuesday · 7 May</span>
          <span className="w-1 h-1 rounded-full bg-[--marlow-text-quiet]" />
          <span>Briefed at 06:42</span>
          <span className="w-1 h-1 rounded-full bg-[--marlow-text-quiet]" />
          <span>Day 47</span>
        </div>

        <MarlowGreeting />

        {/* Briefing strip */}
        <div
          className="mt-10 mb-8 py-4 px-5 bg-white/[0.04] border border-white/[0.07] backdrop-blur-[24px] rounded-full flex items-center gap-4 cursor-pointer transition-all duration-200 hover:bg-white/[0.06] hover:border-white/[0.12]"
          onClick={() => {
            setActiveTab("voice");
            setVoiceActive(true);
          }}
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[--marlow-accent-violet] to-[--marlow-accent-violet-deep] flex items-center justify-center flex-shrink-0 shadow-[0_4px_16px_rgba(126,108,255,0.25)]">
            <div className="flex items-center gap-[2px] h-[14px]">
              {[6, 12, 8, 14, 6].map((h, i) => (
                <span key={i} className="w-[2px] bg-white/85 rounded-sm" style={{
                  height: `${h}px`,
                  animation: "waveAnimate 1.4s ease-in-out infinite",
                  animationDelay: `${i * 0.15}s`,
                }} />
              ))}
            </div>
          </div>
          <div className="flex-1 text-[13.5px] text-[--marlow-text-secondary] leading-[1.4]">
            <span className="text-[--marlow-text-primary] font-medium">Marlow&apos;s morning briefing</span><br />
            <span className="text-[11px] text-[--marlow-text-tertiary]">2 min · revenue spike, the stockout, a Klaviyo idea</span>
          </div>
          <div className="text-[--marlow-text-tertiary] transition-all duration-200 hover:text-[--marlow-accent-violet] hover:translate-x-[2px]">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          </div>
        </div>

        <MarlowStateTabs active={activeTab} onChange={setActiveTab} />

        {activeTab === "cards" && <CardsState />}
        {activeTab === "voice" && <VoiceState onStart={() => setVoiceActive(true)} />}
        {activeTab === "chat" && <ChatState />}
        {activeTab === "drilldown" && <DrilldownState />}
      </main>

      <MarlowRail />

      <MarlowChatDock />
      <MarlowVoiceOverlay active={voiceActive} onClose={() => setVoiceActive(false)} />
      <MarlowSpotlight active={spotlightActive} onClose={() => setSpotlightActive(false)} />
    </div>
  );
}
