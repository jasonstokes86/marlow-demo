"use client";

import MarlowBadge from "./MarlowBadge";
import MarlowMetric from "./MarlowMetric";
import MarlowButton from "./MarlowButton";
import MarlowSparkline from "./MarlowSparkline";

type CardVariant = "good" | "caution" | "info" | "critical";

const accentStripe: Record<CardVariant, string> = {
  good: "after:bg-gradient-to-b after:from-transparent after:via-[--marlow-semantic-green] after:to-transparent",
  caution: "after:bg-gradient-to-b after:from-transparent after:via-[--marlow-semantic-amber] after:to-transparent",
  info: "after:bg-gradient-to-b after:from-transparent after:via-[--marlow-accent-violet] after:to-transparent",
  critical: "after:bg-gradient-to-b after:from-transparent after:via-[--marlow-semantic-critical] after:to-transparent",
};

const metricColors: Record<CardVariant, string> = {
  good: "text-[--marlow-semantic-green]",
  caution: "text-[--marlow-semantic-amber]",
  info: "text-[--marlow-accent-violet]",
  critical: "text-[--marlow-semantic-critical]",
};

export interface CardData {
  variant: CardVariant;
  badge: string;
  time: string;
  metric: string;
  headline?: string;
  narrative: string;
  sparkColor?: string;
  sparkPoints?: string;
  sparkAnnotation?: string;
  actions: { label: string; variant: "primary" | "secondary" | "ghost" }[];
}

export default function MarlowCard({
  card,
  delay = 0,
}: {
  card: CardData;
  delay?: number;
}) {
  return (
    <div
      className={`relative p-6 mb-4 bg-[rgba(255,255,255,0.045)] border border-white/[0.07] rounded-[20px] transition-colors duration-200 ease-out overflow-hidden hover:border-white/[0.14]
        before:content-[''] before:absolute before:inset-0 before:rounded-[20px] before:bg-gradient-to-b before:from-white/[0.03] before:to-transparent before:pointer-events-none
        after:content-[''] after:absolute after:left-0 after:top-[24%] after:bottom-[24%] after:w-[2px] after:opacity-50 ${accentStripe[card.variant]}`}
      style={{
        opacity: 0,
        animation: `cardReveal 0.32s ease-out ${delay}s forwards`,
        willChange: "opacity, transform",
      }}
    >
      {/* Eyebrow */}
      <div className="flex items-center gap-2 mb-4 text-[10.5px] uppercase tracking-[0.10em] font-semibold text-[--marlow-text-tertiary]">
        <MarlowBadge variant={card.variant}>{card.badge}</MarlowBadge>
        <span className="ml-auto text-[--marlow-text-quiet] font-medium">{card.time}</span>
      </div>

      {/* Headline / Metric */}
      {card.headline ? (
        <h2
          className="font-[family-name:_-apple-system,BlinkMacSystemFont,'SF_Pro_Display',system-ui,sans-serif] text-[26px] font-medium tracking-[-0.022em] leading-[1.2] text-[--marlow-text-primary] mb-3"
          dangerouslySetInnerHTML={{ __html: card.headline }}
        />
      ) : (
        <MarlowMetric value={card.metric} color={`tnum font-semibold ${metricColors[card.variant]}`} />
      )}

      {/* Narrative */}
      <p className="text-sm text-[--marlow-text-secondary] leading-[1.6] mb-5 max-w-[56ch] [&_b]:text-[--marlow-text-primary] [&_b]:font-medium"
        dangerouslySetInnerHTML={{ __html: card.narrative }}
      />

      {/* Sparkline */}
      {card.sparkColor && (
        <MarlowSparkline
          color={card.sparkColor}
          points={card.sparkPoints}
          annotation={card.sparkAnnotation}
        />
      )}

      {/* Actions */}
      <div className="flex flex-wrap gap-2 items-center">
        {card.actions.map((action) => (
          <MarlowButton key={action.label} variant={action.variant}>
            {action.label}
          </MarlowButton>
        ))}
      </div>
    </div>
  );
}
