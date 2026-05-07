export default function MarlowGreeting({
  name = "Sarah",
  subtitle = "Two things matter today.",
}: {
  name?: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-6">
      <div className="font-[family-name:_-apple-system,BlinkMacSystemFont,'SF_Pro_Display',system-ui,sans-serif] text-[38px] font-medium tracking-[-0.025em] leading-[1.1] text-[--marlow-text-primary]">
        Morning, {name}.
      </div>
      <div className="font-[family-name:_-apple-system,BlinkMacSystemFont,'SF_Pro_Display',system-ui,sans-serif] text-[38px] font-medium tracking-[-0.025em] leading-[1.1] text-[--marlow-text-tertiary]">
        {subtitle}
      </div>
    </div>
  );
}
