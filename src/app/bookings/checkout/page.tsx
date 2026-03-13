"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { PortalCard } from "@/components/pilgrim/ui/PortalCard";
import { CheckoutStepper } from "@/components/pilgrim/booking/CheckoutStepper";
import { CHECKOUT_ADDONS, CHECKOUT_PRICE_LINES } from "@/data/mock/pilgrimPortal";
import { ErrorState } from "@/components/pilgrim/ui/PageStates";
import { bookingApi } from "@/lib/api/booking-api";
import { paymentApi } from "@/lib/api/payment-api";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STEPS = ["Traveler Details", "Add-ons", "Payment", "Review"];

export default function BookingCheckoutPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [fullName, setFullName] = useState("Ahmed Ali");
  const [email, setEmail] = useState("ahmed@example.com");
  const [passport, setPassport] = useState("A12345678");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<
    "card" | "mada" | "apple_pay" | "google_pay" | "bank_transfer" | "bnpl"
  >("card");
  const [selectedCurrency, setSelectedCurrency] = useState<"SAR" | "USD" | "EUR" | "GBP">("SAR");
  const [card3dsState, setCard3dsState] = useState<"required" | "challenge" | "passed" | "failed">("required");
  const [riskScore, setRiskScore] = useState(72);
  const [bnplScenario, setBnplScenario] = useState<
    "no_instalments_collected" | "partial_instalments_collected" | "all_instalments_collected"
  >("no_instalments_collected");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);

  const addonTotal = useMemo(
    () =>
      CHECKOUT_ADDONS.filter((addon) => selectedAddons.includes(addon.id)).reduce(
        (sum, addon) => sum + addon.price,
        0
      ),
    [selectedAddons]
  );

  const baseTotal = useMemo(
    () => CHECKOUT_PRICE_LINES.reduce((sum, line) => sum + line.amount, 0),
    []
  );

  const grandTotal = baseTotal + addonTotal;

  function onToggleAddon(id: string) {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  async function onConfirmBooking() {
    setSubmitError(null);
    setSubmitMessage(null);
    setIsSubmitting(true);
    try {
      if ((paymentMethod === "card" || paymentMethod === "mada") && card3dsState !== "passed") {
        throw new Error("3D Secure verification must pass before card confirmation.");
      }
      if (riskScore < 40) {
        throw new Error("Payment blocked by risk policy. Please use another method.");
      }
      const draft = await bookingApi.createDraft({
        travelerName: fullName,
        travelerEmail: email,
        passportNumber: passport,
        addons: selectedAddons,
      });
      const paymentIntent = await paymentApi.createIntent({
        amount: grandTotal,
        currency: selectedCurrency,
        method: paymentMethod,
      });
      const confirmation = await bookingApi.confirmBooking({
        draftId: draft.draftId,
        paymentIntentId: paymentIntent.paymentIntentId,
      });
      if (riskScore >= 40 && riskScore <= 70) {
        setSubmitMessage(
          `Payment for ${confirmation.bookingReference} moved to manual review queue (mock). Expected review SLA: 2 hours.`
        );
        return;
      }
      router.push(`/bookings/confirmation/${confirmation.bookingReference}`);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Unable to confirm booking");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <PageScaffold
      title="Booking Checkout"
      description="Complete your booking in four steps with full pricing transparency."
    >
      <div className="space-y-4">
        <CheckoutStepper steps={STEPS} currentStep={step} />

        <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
          <PortalCard title={STEPS[step]}>
            {step === 0 ? (
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="space-y-1 text-sm text-gray-700">
                  <span>Full Name</span>
                  <Input value={fullName} onChange={(e) => setFullName(e.target.value)} />
                </label>
                <label className="space-y-1 text-sm text-gray-700">
                  <span>Email</span>
                  <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
                </label>
                <label className="space-y-1 text-sm text-gray-700 sm:col-span-2">
                  <span>Passport Number</span>
                  <Input value={passport} onChange={(e) => setPassport(e.target.value)} />
                </label>
              </div>
            ) : null}

            {step === 1 ? (
              <div className="space-y-2">
                {CHECKOUT_ADDONS.map((addon) => {
                  const checked = selectedAddons.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={cn(
                        "flex cursor-pointer items-start justify-between gap-3 rounded-lg border p-3",
                        checked ? "border-[#1e5631] bg-[#1e5631]/5" : "border-gray-200"
                      )}
                    >
                      <div className="space-y-0.5">
                        <p className="text-sm font-medium text-gray-900">{addon.label}</p>
                        <p className="text-xs text-gray-600">{addon.description}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-gray-900">
                          SAR {addon.price.toLocaleString()}
                        </span>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onToggleAddon(addon.id)}
                          aria-label={`Select ${addon.label}`}
                        />
                      </div>
                    </label>
                  );
                })}
              </div>
            ) : null}

            {step === 2 ? (
              <div className="space-y-2">
                {[
                  { id: "card", label: "Credit / Debit Card" },
                  { id: "mada", label: "MADA (Saudi domestic cards)" },
                  { id: "apple_pay", label: "Apple Pay" },
                  { id: "google_pay", label: "Google Pay" },
                  { id: "bank_transfer", label: "Bank Transfer (manual proof)" },
                  { id: "bnpl", label: "Buy Now Pay Later (Tabby/Tamara)" },
                ].map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setPaymentMethod(option.id as typeof paymentMethod)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-sm",
                      paymentMethod === option.id
                        ? "border-[#1e5631] bg-[#1e5631]/5"
                        : "border-gray-200"
                    )}
                  >
                    <span>{option.label}</span>
                    <span className="text-xs text-gray-500">
                      {paymentMethod === option.id ? "Selected" : "Select"}
                    </span>
                  </button>
                ))}
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  <label className="space-y-1 text-sm">
                    <span className="text-gray-600">Billing Currency</span>
                    <select
                      value={selectedCurrency}
                      onChange={(e) => setSelectedCurrency(e.target.value as typeof selectedCurrency)}
                      className="h-9 w-full rounded-md border border-gray-200 px-2 text-sm"
                    >
                      {["SAR", "USD", "EUR", "GBP"].map((currency) => (
                        <option key={currency} value={currency}>
                          {currency}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="space-y-1 text-sm">
                    <span className="text-gray-600">Fraud Risk Score</span>
                    <Input
                      type="number"
                      min={1}
                      max={100}
                      value={riskScore}
                      onChange={(e) => setRiskScore(Number(e.target.value))}
                    />
                  </label>
                </div>

                {paymentMethod === "card" || paymentMethod === "mada" ? (
                  <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm">
                    <p className="font-medium text-gray-900">3D Secure Simulation</p>
                    <div className="mt-2 grid gap-2 sm:grid-cols-3">
                      {(["required", "challenge", "passed", "failed"] as const).map((state) => (
                        <Button
                          key={state}
                          type="button"
                          variant={card3dsState === state ? "default" : "outline"}
                          className={cn(
                            "rounded-md",
                            card3dsState === state && "bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
                          )}
                          onClick={() => setCard3dsState(state)}
                        >
                          {state}
                        </Button>
                      ))}
                    </div>
                  </div>
                ) : null}

                {paymentMethod === "bank_transfer" ? (
                  <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                    Bank transfer mode: booking remains pending until proof upload and reconciliation (24-48h mock).
                  </div>
                ) : null}

                {paymentMethod === "bnpl" ? (
                  <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm">
                    <p className="font-medium text-gray-900">BNPL Scenario</p>
                    <select
                      value={bnplScenario}
                      onChange={(e) => setBnplScenario(e.target.value as typeof bnplScenario)}
                      className="mt-2 h-9 w-full rounded-md border border-gray-200 px-2 text-sm"
                    >
                      <option value="no_instalments_collected">No instalments collected</option>
                      <option value="partial_instalments_collected">Partial instalments collected</option>
                      <option value="all_instalments_collected">All instalments collected</option>
                    </select>
                    <p className="mt-2 text-xs text-gray-600">
                      Deposit now: SAR {(grandTotal * 0.25).toLocaleString()} • Remaining instalments managed by
                      BNPL provider.
                    </p>
                  </div>
                ) : null}
              </div>
            ) : null}

            {step === 3 ? (
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-gray-600">Traveler</dt>
                  <dd className="font-medium text-gray-900">{fullName}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Email</dt>
                  <dd className="font-medium text-gray-900">{email}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Passport</dt>
                  <dd className="font-medium text-gray-900">{passport}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Payment Method</dt>
                  <dd className="font-medium text-gray-900">
                    {paymentMethod === "card"
                      ? "Card"
                      : paymentMethod === "mada"
                        ? "MADA"
                      : paymentMethod === "apple_pay"
                        ? "Apple Pay"
                        : paymentMethod === "google_pay"
                          ? "Google Pay"
                          : paymentMethod === "bank_transfer"
                            ? "Bank Transfer"
                        : "BNPL"}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Currency</dt>
                  <dd className="font-medium text-gray-900">{selectedCurrency}</dd>
                </div>
                {paymentMethod === "card" || paymentMethod === "mada" ? (
                  <div className="flex justify-between">
                    <dt className="text-gray-600">3DS Status</dt>
                    <dd className="font-medium text-gray-900">{card3dsState}</dd>
                  </div>
                ) : null}
                {paymentMethod === "bnpl" ? (
                  <div className="flex justify-between">
                    <dt className="text-gray-600">BNPL Scenario</dt>
                    <dd className="font-medium text-gray-900">{bnplScenario.replaceAll("_", " ")}</dd>
                  </div>
                ) : null}
              </dl>
            ) : null}

            <div className="mt-5 flex items-center justify-between">
              <Button
                type="button"
                variant="outline"
                className="rounded-lg"
                onClick={() => setStep((prev) => Math.max(0, prev - 1))}
                disabled={step === 0}
              >
                Back
              </Button>

              {step < STEPS.length - 1 ? (
                <Button
                  type="button"
                  className="rounded-lg bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
                  onClick={() => setStep((prev) => Math.min(STEPS.length - 1, prev + 1))}
                >
                  Next Step
                </Button>
              ) : (
                <div className="space-y-2 text-right">
                  {submitMessage ? (
                    <div className="rounded-lg border border-blue-200 bg-blue-50 p-2 text-xs text-blue-800">
                      {submitMessage}
                    </div>
                  ) : null}
                  {submitError ? <ErrorState message={submitError} onRetry={() => setSubmitError(null)} /> : null}
                  <Button
                    type="button"
                    className="rounded-lg bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
                    onClick={onConfirmBooking}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Confirming..." : "Confirm Booking"}
                  </Button>
                </div>
              )}
            </div>
          </PortalCard>

          <PortalCard title="Price Summary">
            <dl className="space-y-2 text-sm">
              {CHECKOUT_PRICE_LINES.map((line) => (
                <div key={line.label} className="flex justify-between">
                  <dt className="text-gray-600">{line.label}</dt>
                  <dd className="font-medium text-gray-900">SAR {line.amount.toLocaleString()}</dd>
                </div>
              ))}
              <div className="flex justify-between">
                <dt className="text-gray-600">Add-ons</dt>
                <dd className="font-medium text-gray-900">SAR {addonTotal.toLocaleString()}</dd>
              </div>
              <div className="border-t border-gray-200 pt-2">
                <div className="flex justify-between">
                  <dt className="text-base font-semibold text-gray-900">Grand Total</dt>
                  <dd className="text-base font-semibold text-gray-900">
                    SAR {grandTotal.toLocaleString()}
                  </dd>
                </div>
              </div>
            </dl>
          </PortalCard>
        </div>
      </div>
    </PageScaffold>
  );
}
