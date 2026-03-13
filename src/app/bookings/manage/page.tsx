"use client";

import { useEffect, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { PortalCard } from "@/components/pilgrim/ui/PortalCard";
import { ErrorState, LoadingState } from "@/components/pilgrim/ui/PageStates";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { REFUND_PREVIEW } from "@/data/mock/workflows";
import {
  getBookingChangeRequests,
  getWaitlistEntries,
  requestCancellation,
  submitBookingDateChange,
  updateWaitlistEntry,
} from "@/lib/mock-services";
import type { BookingChangeRequest, WaitlistEntry } from "@/types/workflows";

const BOOKING_STATE_MATRIX = [
  { state: "Pending Payment", pilgrimCan: "Complete payment, cancel", next: "Pending Permit / Cancelled" },
  { state: "Pending Permit", pilgrimCan: "Track status, contact support", next: "Confirmed / Failed" },
  { state: "Pending Approval", pilgrimCan: "Cancel request", next: "Confirmed / Expired" },
  { state: "Confirmed", pilgrimCan: "Modify, cancel", next: "In Progress / Cancelled" },
  { state: "In Progress", pilgrimCan: "Contact host", next: "Completed" },
  { state: "Completed", pilgrimCan: "Leave review", next: "N/A" },
  { state: "Cancelled", pilgrimCan: "View refund status", next: "Refunded" },
  { state: "Refunded", pilgrimCan: "Download receipt", next: "N/A" },
  { state: "Expired", pilgrimCan: "Create new booking", next: "N/A" },
  { state: "Failed", pilgrimCan: "Get refund + voucher", next: "Refunded" },
] as const;

export default function BookingManagementPage() {
  const [checkin, setCheckin] = useState("2026-02-07");
  const [checkout, setCheckout] = useState("2026-02-12");
  const [reason, setReason] = useState("Date change due to flight adjustment");
  const [changeRequests, setChangeRequests] = useState<BookingChangeRequest[]>([]);
  const [waitlistEntries, setWaitlistEntries] = useState<WaitlistEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmittingChange, setIsSubmittingChange] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);
  const [waitlistActionId, setWaitlistActionId] = useState<string | null>(null);
  const [policyType, setPolicyType] = useState<"flexible" | "moderate" | "strict">("moderate");
  const [bnplCancellationScenario, setBnplCancellationScenario] = useState<
    "no_instalments" | "partial_instalments" | "all_instalments"
  >("no_instalments");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      setError(null);
      setIsLoading(true);
      try {
        const [requests, waitlist] = await Promise.all([
          getBookingChangeRequests(),
          getWaitlistEntries(),
        ]);
        setChangeRequests(requests);
        setWaitlistEntries(waitlist);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load booking management data");
      } finally {
        setIsLoading(false);
      }
    }
    void loadData();
  }, []);

  async function onSubmitDateChange() {
    setError(null);
    setMessage(null);
    setIsSubmittingChange(true);
    try {
      const created = await submitBookingDateChange({ checkin, checkout, reason });
      setChangeRequests((prev) => [created, ...prev]);
      setMessage("Date change submitted and queued for permit sync.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit date change");
    } finally {
      setIsSubmittingChange(false);
    }
  }

  async function onConfirmCancellation() {
    setError(null);
    setMessage(null);
    setIsCancelling(true);
    try {
      const result = await requestCancellation();
      setMessage(`Cancellation confirmed. Refund ETA: ${result.refundEta}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Cancellation failed");
    } finally {
      setIsCancelling(false);
    }
  }

  async function onWaitlistAction(entryId: string, action: "accept" | "leave") {
    setError(null);
    setMessage(null);
    setWaitlistActionId(entryId);
    try {
      const updated = await updateWaitlistEntry(entryId, action);
      if (updated) {
        setWaitlistEntries((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      }
      setMessage(action === "accept" ? "Offer accepted successfully." : "Removed from waitlist.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Waitlist update failed");
    } finally {
      setWaitlistActionId(null);
    }
  }

  return (
    <PageScaffold
      title="Post-Booking Management"
      description="Modify dates, preview cancellation refunds, and manage waitlist offers."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {error ? <ErrorState message={error} onRetry={() => setError(null)} /> : null}
        {message ? (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800 lg:col-span-2">
            {message}
          </div>
        ) : null}
        <PortalCard
          title="Modify Booking Dates"
          description="Submit date changes and keep permit status in sync."
        >
          <div className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">New Check-in</span>
                <Input type="date" value={checkin} onChange={(e) => setCheckin(e.target.value)} />
              </label>
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">New Check-out</span>
                <Input type="date" value={checkout} onChange={(e) => setCheckout(e.target.value)} />
              </label>
            </div>
            <label className="space-y-1 text-sm">
              <span className="text-gray-600">Change reason</span>
              <Input value={reason} onChange={(e) => setReason(e.target.value)} />
            </label>
            <Button
              className="rounded-lg bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
              onClick={() => void onSubmitDateChange()}
              disabled={isSubmittingChange}
            >
              {isSubmittingChange ? "Submitting..." : "Submit Date Change"}
            </Button>
          </div>

          <div className="mt-4 space-y-2 rounded-lg border border-gray-200 p-3">
            {isLoading ? <LoadingState rows={1} /> : null}
            {changeRequests.map((request) => (
              <article key={request.id} className="text-sm">
                <p className="font-medium text-gray-900">{request.bookingReference}</p>
                <p className="text-gray-600">{request.oldDates} → {request.newDates}</p>
                <p className="text-gray-600">
                  Fare difference: SAR {request.fareDifference.toLocaleString()}
                </p>
                <p className="text-xs text-blue-700">Permit sync: {request.permitSync}</p>
              </article>
            ))}
          </div>
        </PortalCard>

        <PortalCard
          title="Cancellation Refund Preview"
          description="Transparent net refund breakdown before confirmation."
        >
          <div className="mb-3 grid gap-2 sm:grid-cols-2">
            <label className="space-y-1 text-sm">
              <span className="text-gray-600">Cancellation Policy</span>
              <select
                value={policyType}
                onChange={(e) => setPolicyType(e.target.value as typeof policyType)}
                className="h-9 w-full rounded-md border border-gray-200 px-2 text-sm"
              >
                <option value="flexible">Flexible</option>
                <option value="moderate">Moderate</option>
                <option value="strict">Strict</option>
              </select>
            </label>
            <label className="space-y-1 text-sm">
              <span className="text-gray-600">BNPL Cancellation Scenario</span>
              <select
                value={bnplCancellationScenario}
                onChange={(e) => setBnplCancellationScenario(e.target.value as typeof bnplCancellationScenario)}
                className="h-9 w-full rounded-md border border-gray-200 px-2 text-sm"
              >
                <option value="no_instalments">No instalments collected</option>
                <option value="partial_instalments">Partial instalments paid</option>
                <option value="all_instalments">All instalments paid</option>
              </select>
            </label>
          </div>

          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-gray-600">Total paid</dt>
              <dd className="font-medium text-gray-900">SAR {REFUND_PREVIEW.totalPaid.toLocaleString()}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-600">Supplier fee</dt>
              <dd className="font-medium text-gray-900">- SAR {REFUND_PREVIEW.supplierFee.toLocaleString()}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-600">Platform fee</dt>
              <dd className="font-medium text-gray-900">- SAR {REFUND_PREVIEW.platformFee.toLocaleString()}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-600">Gateway fee</dt>
              <dd className="font-medium text-gray-900">- SAR {REFUND_PREVIEW.gatewayFee.toLocaleString()}</dd>
            </div>
            <div className="border-t border-gray-200 pt-2">
              <div className="flex justify-between">
                <dt className="text-base font-semibold text-gray-900">Net refund</dt>
                <dd className="text-base font-semibold text-emerald-700">
                  SAR {REFUND_PREVIEW.netRefund.toLocaleString()}
                </dd>
              </div>
            </div>
          </dl>
          <div className="mt-3">
            <Button
              variant="outline"
              className="rounded-lg border-red-200 text-red-700 hover:bg-red-50"
              onClick={() => void onConfirmCancellation()}
              disabled={isCancelling}
            >
              {isCancelling ? "Confirming..." : "Confirm Cancellation"}
            </Button>
          </div>
          <p className="mt-2 text-xs text-gray-500">
            Policy mode: <span className="font-medium">{policyType}</span> • BNPL:{" "}
            <span className="font-medium">{bnplCancellationScenario.replace("_", " ")}</span>
          </p>
        </PortalCard>

        <PortalCard
          title="Waitlist Management"
          description="Track your queue positions and time-limited booking offers."
          className="lg:col-span-2"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {isLoading ? <LoadingState rows={2} /> : null}
            {waitlistEntries.map((entry) => (
              <article key={entry.id} className="rounded-lg border border-gray-200 p-3 text-sm">
                <p className="font-medium text-gray-900">{entry.propertyName}</p>
                <p className="text-gray-600">{entry.city} • {entry.travelDates}</p>
                <p className="text-gray-600">Queue position: #{entry.position}</p>
                {entry.offerExpiresAt ? (
                  <p className="text-xs text-amber-700">Offer expires: {entry.offerExpiresAt}</p>
                ) : null}
                <div className="mt-2">
                  {entry.status === "offered" ? (
                    <Button
                      className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
                      onClick={() => void onWaitlistAction(entry.id, "accept")}
                      disabled={waitlistActionId === entry.id}
                    >
                      {waitlistActionId === entry.id ? "Applying..." : "Accept Offer"}
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      className="rounded-md"
                      onClick={() => void onWaitlistAction(entry.id, "leave")}
                      disabled={waitlistActionId === entry.id}
                    >
                      {waitlistActionId === entry.id ? "Applying..." : "Leave Waitlist"}
                    </Button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </PortalCard>

        <PortalCard
          title="Booking State Matrix"
          description="Full post-booking state flow coverage aligned to Module 10."
          className="lg:col-span-2"
        >
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="min-w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-500">
                <tr>
                  <th className="px-3 py-2">State</th>
                  <th className="px-3 py-2">Pilgrim Can</th>
                  <th className="px-3 py-2">Next State</th>
                </tr>
              </thead>
              <tbody>
                {BOOKING_STATE_MATRIX.map((row) => (
                  <tr key={row.state} className="border-t border-gray-100">
                    <td className="px-3 py-2 font-medium text-gray-900">{row.state}</td>
                    <td className="px-3 py-2 text-gray-700">{row.pilgrimCan}</td>
                    <td className="px-3 py-2 text-gray-700">{row.next}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </PortalCard>
      </div>
    </PageScaffold>
  );
}
