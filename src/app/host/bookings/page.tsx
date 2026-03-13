import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";

const HOST_BOOKING_INBOX = [
  {
    id: "hb-1",
    guestName: "Ahmed Ali",
    bookingRef: "MS-784590",
    dates: "2026-02-10 - 2026-02-14",
    guests: 2,
    payout: 1840,
    status: "pending_approval",
  },
  {
    id: "hb-2",
    guestName: "Fatima Khan",
    bookingRef: "MS-784591",
    dates: "2026-02-15 - 2026-02-19",
    guests: 3,
    payout: 2210,
    status: "confirmed",
  },
  {
    id: "hb-3",
    guestName: "Omar Farooq",
    bookingRef: "MS-784592",
    dates: "2026-02-21 - 2026-02-24",
    guests: 1,
    payout: 980,
    status: "checkin_today",
  },
];

export default function HostBookingsPage() {
  return (
    <PageScaffold
      title="Host Booking Inbox"
      description="Review incoming requests, guest details, and booking actions."
    >
      <RoleGuard allowed={["host"]}>
        <RoleWorkspace
          role="host"
          title="Booking Inbox"
          description="Request-to-book approvals, confirmations, and check-in readiness."
        >
          <div className="space-y-2">
            {HOST_BOOKING_INBOX.map((item) => (
              <article key={item.id} className="rounded-lg border border-gray-200 p-3 text-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-900">{item.guestName}</p>
                    <p className="text-xs text-gray-500">
                      {item.bookingRef} • {item.dates}
                    </p>
                    <p className="text-xs text-gray-500">{item.guests} guests</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">SAR {item.payout.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">{item.status.replace("_", " ")}</p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {item.status === "pending_approval" ? (
                    <>
                      <Button className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90">
                        Accept
                      </Button>
                      <Button variant="outline" className="rounded-md border-red-200 text-red-700 hover:bg-red-50">
                        Decline
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button variant="outline" className="rounded-md">
                        Message Guest
                      </Button>
                      <Button variant="outline" className="rounded-md">
                        View Details
                      </Button>
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
