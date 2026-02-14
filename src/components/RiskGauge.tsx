import { useEffect, useState } from "react";

interface RiskGaugeProps {
  percentage: number;
  size?: number;
}

const RiskGauge = ({ percentage, size = 220 }: RiskGaugeProps) => {
  const [animatedPercent, setAnimatedPercent] = useState(0);
  const strokeWidth = 16;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const halfCircumference = circumference / 2;

  // Animate from the left side of the semi-circle
  const offset = halfCircumference - (animatedPercent / 100) * halfCircumference;

  const getColor = (p: number) => {
    if (p <= 30) return { stroke: "hsl(152, 60%, 42%)", label: "Low Risk", bg: "hsl(152, 60%, 42%, 0.1)" };
    if (p <= 60) return { stroke: "hsl(38, 92%, 50%)", label: "Medium Risk", bg: "hsl(38, 92%, 50%, 0.1)" };
    return { stroke: "hsl(0, 72%, 55%)", label: "High Risk", bg: "hsl(0, 72%, 55%, 0.1)" };
  };

  const colorInfo = getColor(percentage);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedPercent(percentage), 200);
    return () => clearTimeout(timer);
  }, [percentage]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative" style={{ width: size, height: size / 2 + 20 }}>
        <svg
          width={size}
          height={size / 2 + strokeWidth}
          viewBox={`0 0 ${size} ${size / 2 + strokeWidth}`}
        >
          {/* Background arc */}
          <path
            d={`M ${strokeWidth / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size / 2}`}
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          {/* Filled arc */}
          <path
            d={`M ${strokeWidth / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size / 2}`}
            fill="none"
            stroke={colorInfo.stroke}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={halfCircumference}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 1.5s ease-out" }}
          />
        </svg>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
          <span className="font-heading text-4xl font-bold" style={{ color: colorInfo.stroke }}>
            {Math.round(animatedPercent)}%
          </span>
        </div>
      </div>
      <span
        className="rounded-full px-4 py-1.5 text-sm font-semibold"
        style={{ backgroundColor: colorInfo.bg, color: colorInfo.stroke }}
      >
        {colorInfo.label}
      </span>
    </div>
  );
};

export default RiskGauge;
