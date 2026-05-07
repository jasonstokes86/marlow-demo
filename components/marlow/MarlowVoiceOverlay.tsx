"use client";

import MarlowButton from "./MarlowButton";

const transcript = `"Good morning, Sarah. Tuesday's looking strong. Instagram story from Holly drove £8,420 in sales. Her audience loves full-price items. Meanwhile, Linen Trousers are three days from stockout — current demand is up 24% week-over-week. I recommend immediate action there. On the SEO side, you're six keywords from top-ten for Linen Trousers. A content refresh and some internal linking could close that gap. Paid side is hot — Max found a new female audience, 25-34, doing 3.2x ROAS. There's room to scale that spend. I've prepared a detailed briefing. You can ask me anything, or jump to any of these areas."`;

const quickActions = [
  { label: "Tell me more about stockout", primary: true },
  { label: "Linen Trousers action plan", primary: false },
  { label: "Scale Max's campaign", primary: false },
];

export default function MarlowVoiceOverlay({
  active,
  onClose,
}: {
  active: boolean;
  onClose: () => void;
}) {
  if (!active) return null;

  return (
    <div className="fixed inset-0 bg-black/90 flex flex-col items-center justify-center z-[1000] backdrop-blur-[10px]">
      <button
        onClick={onClose}
        className="absolute top-6 right-6 w-10 h-10 bg-white/10 border border-white/20 rounded-full cursor-pointer flex items-center justify-center text-lg transition-all duration-[240ms] hover:bg-white/15 text-[--marlow-text-primary]"
      >
        ✕
      </button>

      <div className="text-center flex flex-col items-center gap-6 max-w-[600px] px-8">
        <div className="text-2xl font-semibold text-[--marlow-text-primary]">
          Sarah&apos;s Morning Briefing
        </div>

        {/* Waveform */}
        <div className="w-[200px] h-[100px] flex items-end justify-center gap-1">
          {[30, 50, 70, 50, 40, 60, 50, 45].map((h, i) => (
            <div
              key={i}
              className="w-1 bg-gradient-to-t from-[--marlow-accent-violet-deep] to-[--marlow-accent-violet] rounded-sm"
              style={{
                height: `${h}%`,
                animation: `waveAnimate 0.6s ease-in-out infinite`,
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>

        <div className="text-lg font-medium text-[--marlow-text-primary] max-w-[500px] leading-[1.6]">
          {transcript}
        </div>

        <div className="text-xs text-[--marlow-text-quiet] mt-4">
          Press Escape to close · Click a question to respond
        </div>

        <div className="flex gap-3 mt-6 flex-wrap justify-center">
          {quickActions.map((action) => (
            <MarlowButton key={action.label} variant={action.primary ? "primary" : "secondary"}>
              {action.label}
            </MarlowButton>
          ))}
        </div>
      </div>
    </div>
  );
}
