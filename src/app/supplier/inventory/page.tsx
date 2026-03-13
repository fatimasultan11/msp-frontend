"use client";

import { useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const ROOM_TYPES = [
  {
    id: "standard",
    name: "Standard Room",
    totalUnits: 30,
    todayAvailable: 12,
    baseRate: 420,
  },
  {
    id: "deluxe",
    name: "Deluxe Room",
    totalUnits: 20,
    todayAvailable: 7,
    baseRate: 560,
  },
  {
    id: "suite",
    name: "Suite",
    totalUnits: 10,
    todayAvailable: 2,
    baseRate: 890,
  },
] as const;

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function SupplierInventoryPage() {
  const [selectedRoomType, setSelectedRoomType] = useState("standard");
  const [newRate, setNewRate] = useState("450");
  const [bulkAvailability, setBulkAvailability] = useState("15");
  const [conflictMode, setConflictMode] = useState<"normal" | "partner_delay" | "overbooking_recovery">("normal");
  const [overbookingPolicy, setOverbookingPolicy] = useState<"strict_stop_sell" | "buffer_5pct" | "manual_approval">(
    "buffer_5pct"
  );
  const [message, setMessage] = useState<string | null>(null);

  return (
    <PageScaffold
      title="Inventory Management"
      description="Manage room-type availability, pricing calendar, and bulk inventory controls."
    >
      <RoleGuard allowed={["supplier"]}>
        <RoleWorkspace
          role="supplier"
          title="Inventory Matrix"
          description="Real-time room inventory and pricing controls for supplier operations."
        >
          {message ? (
            <div className="mb-3 rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-800">
              {message}
            </div>
          ) : null}
          <section className="mb-4 rounded-lg border border-gray-200 p-4">
            <h3 className="text-sm font-semibold text-gray-900">Sync & Overbooking Control Plane</h3>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">Conflict handling mode</span>
                <select
                  value={conflictMode}
                  onChange={(e) => setConflictMode(e.target.value as typeof conflictMode)}
                  className="h-10 w-full rounded-md border border-gray-200 px-3 text-sm"
                >
                  <option value="normal">Normal Sync</option>
                  <option value="partner_delay">Partner Delay Fallback</option>
                  <option value="overbooking_recovery">Overbooking Recovery</option>
                </select>
              </label>
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">Overbooking policy</span>
                <select
                  value={overbookingPolicy}
                  onChange={(e) => setOverbookingPolicy(e.target.value as typeof overbookingPolicy)}
                  className="h-10 w-full rounded-md border border-gray-200 px-3 text-sm"
                >
                  <option value="strict_stop_sell">Strict Stop-Sell</option>
                  <option value="buffer_5pct">Allow 5% Buffer</option>
                  <option value="manual_approval">Manual Approval Required</option>
                </select>
              </label>
            </div>
            <p className="mt-2 text-xs text-gray-600">
              {conflictMode === "normal"
                ? "Inventory feeds are healthy. Standard reconciliation cadence is active."
                : conflictMode === "partner_delay"
                  ? "Partner delay fallback active: stale feeds are quarantined and manual reconcile queue is prioritized."
                  : "Overbooking recovery mode active: conflict reservations routed to re-allocation queue with compensation prompts."}
            </p>
          </section>

          <section className="rounded-lg border border-gray-200 p-4">
            <h3 className="text-sm font-semibold text-gray-900">Room Type Availability</h3>
            <div className="mt-3 overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-xs text-gray-500">
                    <th className="px-2 py-2 font-medium">Room Type</th>
                    <th className="px-2 py-2 font-medium">Total Units</th>
                    <th className="px-2 py-2 font-medium">Available Today</th>
                    <th className="px-2 py-2 font-medium">Base Rate</th>
                    <th className="px-2 py-2 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {ROOM_TYPES.map((room) => (
                    <tr key={room.id} className="border-b border-gray-100">
                      <td className="px-2 py-2 font-medium text-gray-900">{room.name}</td>
                      <td className="px-2 py-2 text-gray-700">{room.totalUnits}</td>
                      <td className="px-2 py-2 text-gray-700">{room.todayAvailable}</td>
                      <td className="px-2 py-2 text-gray-700">SAR {room.baseRate}</td>
                      <td className="px-2 py-2">
                        <button
                          type="button"
                          onClick={() => setSelectedRoomType(room.id)}
                          className={`rounded-md px-2 py-1 text-xs ${
                            selectedRoomType === room.id
                              ? "bg-[#1e5631] text-white"
                              : "border border-gray-200 text-gray-700"
                          }`}
                        >
                          {selectedRoomType === room.id ? "Selected" : "Manage"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_320px]">
            <section className="rounded-lg border border-gray-200 p-4">
              <h3 className="text-sm font-semibold text-gray-900">Pricing Calendar</h3>
              <div className="mt-3 grid grid-cols-7 gap-2 text-center text-xs font-medium text-gray-500">
                {DAYS.map((day) => (
                  <div key={day} className="py-1">
                    {day}
                  </div>
                ))}
              </div>
              <div className="mt-2 grid grid-cols-7 gap-2">
                {Array.from({ length: 35 }).map((_, idx) => {
                  const day = idx + 1;
                  const highRate = [5, 6, 12, 13, 19, 20].includes(day);
                  const soldOut = [10, 24].includes(day);
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={`h-12 rounded-md border p-1 text-left text-[10px] ${
                        soldOut
                          ? "border-gray-300 bg-gray-100 text-gray-500"
                          : highRate
                            ? "border-[#c9a86c]/50 bg-[#c9a86c]/10 text-[#6f5835]"
                            : "border-gray-200 bg-white text-gray-700"
                      }`}
                    >
                      <div className="font-medium">{day <= 31 ? day : ""}</div>
                      {day <= 31 ? (
                        <div className="mt-0.5 text-[9px]">
                          {soldOut ? "Sold out" : highRate ? "SAR 620" : "SAR 450"}
                        </div>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="rounded-lg border border-gray-200 p-4">
              <h3 className="text-sm font-semibold text-gray-900">Bulk Controls</h3>
              <div className="mt-3 space-y-3">
                <label className="space-y-1 text-sm">
                  <span className="text-gray-600">Selected room type</span>
                  <select
                    className="h-10 w-full rounded-md border border-gray-200 px-3 text-sm"
                    value={selectedRoomType}
                    onChange={(e) => setSelectedRoomType(e.target.value)}
                  >
                    {ROOM_TYPES.map((room) => (
                      <option key={room.id} value={room.id}>
                        {room.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1 text-sm">
                  <span className="text-gray-600">Update nightly rate (SAR)</span>
                  <Input value={newRate} onChange={(e) => setNewRate(e.target.value)} />
                </label>

                <label className="space-y-1 text-sm">
                  <span className="text-gray-600">Set available units</span>
                  <Input value={bulkAvailability} onChange={(e) => setBulkAvailability(e.target.value)} />
                </label>

                <div className="flex flex-wrap gap-2">
                  <Button
                    className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
                    onClick={() =>
                      setMessage(
                        `Rate/availability applied in mock mode (${selectedRoomType}, SAR ${newRate}, ${bulkAvailability} units).`
                      )
                    }
                  >
                    Apply to Selected Dates
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-md"
                    onClick={() => setMessage(`Selected dates blocked for ${selectedRoomType} in mock mode.`)}
                  >
                    Block Dates
                  </Button>
                </div>
              </div>
            </section>
          </div>

          <section className="mt-4 rounded-lg border border-gray-200 p-4">
            <h3 className="text-sm font-semibold text-gray-900">Conflict & Recovery Queue</h3>
            <div className="mt-3 overflow-x-auto">
              <table className="min-w-full text-left text-xs">
                <thead className="text-gray-500">
                  <tr>
                    <th className="px-2 py-2">Conflict</th>
                    <th className="px-2 py-2">Channel</th>
                    <th className="px-2 py-2">Impact</th>
                    <th className="px-2 py-2">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      id: "INV-CF-1001",
                      channel: "OTA Partner A",
                      impact: "2 rooms oversold",
                      action: "Reallocate + upgrade",
                    },
                    {
                      id: "INV-CF-1002",
                      channel: "B2B Agent Feed",
                      impact: "Rate mismatch",
                      action: "Force rate sync",
                    },
                    {
                      id: "INV-CF-1003",
                      channel: "Direct API",
                      impact: "Stale availability",
                      action: "Manual reconciliation",
                    },
                  ].map((row) => (
                    <tr key={row.id} className="border-t border-gray-100">
                      <td className="px-2 py-2 text-gray-900">{row.id}</td>
                      <td className="px-2 py-2 text-gray-700">{row.channel}</td>
                      <td className="px-2 py-2 text-gray-700">{row.impact}</td>
                      <td className="px-2 py-2">
                        <button
                          type="button"
                          className="rounded-md border border-gray-200 px-2 py-1 text-[11px] text-gray-700"
                          onClick={() => setMessage(`${row.action} triggered for ${row.id} (mock).`)}
                        >
                          {row.action}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
