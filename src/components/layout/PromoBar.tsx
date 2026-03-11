import { cn } from "@/lib/utils";

const DEFAULT_MESSAGES = {
  left: "ENJOY 10% Savings — Code: UMRAH10",
  right: "Travel as a Group of 5 & Enjoy an Exclusive 10% Savings — Code: UMRAH10",
};

interface PromoBarProps {
  left?: string;
  right?: string;
  className?: string;
}

export function PromoBar({
  left = DEFAULT_MESSAGES.left,
  right = DEFAULT_MESSAGES.right,
  className,
}: PromoBarProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between bg-[var(--madinah-green)] px-4 py-2 text-xs font-medium text-white",
        className
      )}
    >
      <span className="truncate">{left}</span>
      <span className="hidden truncate sm:inline">{right}</span>
    </div>
  );
}
