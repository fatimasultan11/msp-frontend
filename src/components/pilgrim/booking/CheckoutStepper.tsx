import { Check } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

interface CheckoutStepperProps {
  steps: string[];
  currentStep: number;
}

export function CheckoutStepper({ steps, currentStep }: CheckoutStepperProps) {
  return (
    <ol className="grid gap-3 sm:grid-cols-4" aria-label="Checkout steps">
      {steps.map((step, index) => {
        const done = index < currentStep;
        const active = index === currentStep;
        return (
          <li
            key={step}
            className={cn(
              "flex items-center gap-2 rounded-lg border px-3 py-2 text-sm",
              done
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : active
                  ? "border-[#c9a86c] bg-[#c9a86c]/10 text-[#6f5835]"
                  : "border-gray-200 bg-white text-gray-500"
            )}
          >
            <span
              className={cn(
                "inline-flex size-5 items-center justify-center rounded-full text-xs font-semibold",
                done ? "bg-emerald-600 text-white" : "bg-gray-200 text-gray-700"
              )}
            >
              {done ? <Check className="size-3.5" weight="bold" /> : index + 1}
            </span>
            <span>{step}</span>
          </li>
        );
      })}
    </ol>
  );
}
