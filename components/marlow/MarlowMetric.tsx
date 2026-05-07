export default function MarlowMetric({
  value,
  color = "text-[--marlow-text-primary]",
}: {
  value: string;
  color?: string;
}) {
  return (
    <div
      className={`font-[family-name:_-apple-system,BlinkMacSystemFont,'SF_Pro_Display',system-ui,sans-serif] text-[26px] font-medium tracking-[-0.022em] leading-[1.2] mb-3 ${color}`}
      style={{ animationName: "numberTick", animationDuration: "0.7s", animationTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)" }}
    >
      {value}
    </div>
  );
}
