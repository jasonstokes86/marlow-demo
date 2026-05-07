export default function MarlowSparkline({
  color = "#7dd3a8",
  points = "M0,48 C40,46 80,48 120,42 C160,36 200,38 240,34 C280,32 320,30 360,32 C400,28 440,20 480,10 C500,7 520,11 540,7 L600,4",
  annotation,
}: {
  color?: string;
  points?: string;
  annotation?: string;
}) {
  return (
    <div className="h-16 -mx-2 mb-5 relative">
      <svg viewBox="0 0 600 64" preserveAspectRatio="none" className="w-full h-full block">
        <defs>
          <linearGradient id={`sg-${color.replace("#", "")}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.28" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${points} L600,64 L0,64 Z`} fill={`url(#sg-${color.replace("#", "")})`} />
        <path d={points} stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <circle cx="600" cy="4" r="3.5" fill={color} />
        <circle cx="600" cy="4" r="6" fill={color} opacity="0.25" />
      </svg>
      {annotation && (
        <div className="absolute top-0 right-2 text-[10.5px] text-[--marlow-text-tertiary] tnum">
          {annotation}
        </div>
      )}
    </div>
  );
}
