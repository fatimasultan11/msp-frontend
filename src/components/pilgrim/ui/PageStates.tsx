import { WarningCircle, Tray, ArrowsClockwise } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  title: string;
  message: string;
}

export function EmptyState({ title, message }: EmptyStateProps) {
  return (
    <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-8 text-center">
      <Tray className="mx-auto size-6 text-gray-400" aria-hidden="true" />
      <h3 className="mt-2 text-sm font-semibold text-gray-900">{title}</h3>
      <p className="mt-1 text-sm text-gray-600">{message}</p>
    </div>
  );
}

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="rounded-xl border border-red-200 bg-red-50 p-4">
      <div className="flex items-start justify-between gap-3">
        <p className="inline-flex items-center gap-1.5 text-sm text-red-700">
          <WarningCircle className="size-4" weight="fill" aria-hidden="true" />
          {message}
        </p>
        {onRetry ? (
          <Button
            variant="outline"
            size="sm"
            className="h-7 rounded-md border-red-200 bg-white text-red-700 hover:bg-red-100"
            onClick={onRetry}
          >
            Retry
          </Button>
        ) : null}
      </div>
    </div>
  );
}

interface LoadingStateProps {
  rows?: number;
}

export function LoadingState({ rows = 3 }: LoadingStateProps) {
  return (
    <div className="space-y-2" aria-label="Loading content">
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="h-20 animate-pulse rounded-xl border border-gray-200 bg-gray-100"
        />
      ))}
      <p className="inline-flex items-center gap-1 text-xs text-gray-500">
        <ArrowsClockwise className="size-3.5 animate-spin" aria-hidden="true" />
        Loading mock data...
      </p>
    </div>
  );
}
