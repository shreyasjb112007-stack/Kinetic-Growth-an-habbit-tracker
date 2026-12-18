import React, { useEffect, useRef } from 'react';

interface ProgressRingProps {
  percent: number;     // 0–100
  size?: number;       // px
  strokeWidth?: number;
  label?: string;
}

export default function ProgressRing({
  percent,
  size = 160,
  strokeWidth = 12,
  label = 'Daily Goal',
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(percent, 100) / 100) * circumference;

  const circleRef = useRef<SVGCircleElement>(null);

  // Animate on mount
  useEffect(() => {
    const el = circleRef.current;
    if (!el) return;
    el.style.strokeDashoffset = String(circumference);
    requestAnimationFrame(() => {
      el.style.transition = 'stroke-dashoffset 1s cubic-bezier(0.4,0,0.2,1)';
      el.style.strokeDashoffset = String(offset);
    });
  }, [circumference, offset]);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg className="w-full h-full -rotate-90" viewBox={`0 0 ${size} ${size}`}>
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          strokeWidth={strokeWidth}
          className="text-surface-container-high dark:text-surface-container"
          stroke="currentColor"
        />
        {/* Progress */}
        <circle
          ref={circleRef}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
          className="text-primary-container"
          stroke="currentColor"
        />
      </svg>
      {/* Center label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-display text-primary dark:text-primary-fixed-dim leading-none">
          {Math.round(percent)}%
        </span>
        <span className="font-label-sm text-label-sm text-on-surface-variant opacity-70">
          {label}
        </span>
      </div>
    </div>
  );
}
