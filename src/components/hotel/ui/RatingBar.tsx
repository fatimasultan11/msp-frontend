"use client";

import { cn } from "@/lib/utils";

interface RatingBarProps {
  label: string;
  score: number;
  maxScore?: number;
  showLabel?: boolean;
  labelWidth?: string;
  barColor?: string;
  className?: string;
}

export function RatingBar({
  label,
  score,
  maxScore = 10,
  showLabel = true,
  labelWidth = "w-20",
  barColor = "bg-[#1e5631]",
  className,
}: RatingBarProps) {
  const percentage = (score / maxScore) * 100;

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {showLabel && (
        <span className={cn("shrink-0 text-sm text-gray-600", labelWidth)}>
          {label}
        </span>
      )}
      <div
        className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200"
        role="progressbar"
        aria-valuenow={score}
        aria-valuemin={0}
        aria-valuemax={maxScore}
        aria-label={`${label}: ${score} out of ${maxScore}`}
      >
        <div
          className={cn("h-full rounded-full transition-all", barColor)}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="w-8 shrink-0 text-right text-sm font-medium text-gray-900">
        {score}
      </span>
    </div>
  );
}
