"use client";

type ButtonVariant = "primary" | "secondary" | "ghost";

export default function MarlowButton({
  variant = "secondary",
  children,
  onClick,
}: {
  variant?: ButtonVariant;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  const base = "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-[12.5px] font-medium cursor-pointer transition-all duration-180 whitespace-nowrap tracking-[-0.005em]";

  const styles: Record<ButtonVariant, string> = {
    primary:
      "bg-gradient-to-b from-[--marlow-accent-violet] to-[--marlow-accent-violet-deep] border-[rgba(184,164,255,0.3)] text-white shadow-[0_2px_8px_rgba(126,108,255,0.25),inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_4px_14px_rgba(126,108,255,0.35),inset_0_1px_0_rgba(255,255,255,0.25)] hover:-translate-y-px",
    secondary:
      "bg-white/[0.04] border-white/[0.07] text-[--marlow-text-primary] hover:bg-white/[0.06] hover:border-white/[0.12]",
    ghost:
      "bg-transparent border-transparent text-[--marlow-text-tertiary] px-2.5 hover:text-[--marlow-text-secondary] hover:bg-white/[0.04]",
  };

  return (
    <button className={`${base} ${styles[variant]}`} onClick={onClick}>
      {children}
    </button>
  );
}
