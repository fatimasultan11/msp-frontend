import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PortalCardProps {
  title: string;
  description?: string;
  className?: string;
  children: ReactNode;
  action?: ReactNode;
}

export function PortalCard({
  title,
  description,
  className,
  children,
  action,
}: PortalCardProps) {
  return (
    <section
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6",
        className
      )}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-gray-900">{title}</h2>
          {description ? (
            <p className="mt-1 text-sm leading-6 text-gray-600">{description}</p>
          ) : null}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
