type BadgeVariant = "good" | "caution" | "info" | "critical";

const variantStyles: Record<BadgeVariant, string> = {
  good: "text-[--marlow-semantic-green] border-[rgba(125,211,168,0.2)] bg-[rgba(125,211,168,0.10)]",
  caution: "text-[--marlow-semantic-amber] border-[rgba(232,184,125,0.2)] bg-[rgba(232,184,125,0.10)]",
  info: "text-[--marlow-accent-violet] border-[rgba(184,164,255,0.22)] bg-[rgba(184,164,255,0.08)]",
  critical: "text-[--marlow-semantic-critical] border-[rgba(255,139,139,0.2)] bg-[rgba(255,139,139,0.10)]",
};

export default function MarlowBadge({
  variant,
  children,
}: {
  variant: BadgeVariant;
  children: React.ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-[5px] px-2 py-[3px] rounded-full border text-[10px] uppercase tracking-[0.08em] font-semibold ${variantStyles[variant]}`}
    >
      <span className="w-[5px] h-[5px] rounded-full bg-current" />
      {children}
    </span>
  );
}
