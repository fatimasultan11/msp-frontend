import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";

const HOST_LISTINGS = [
  { id: "l1", name: "Madinah Family Suite", city: "Madinah", status: "Live", nightlyRate: 520 },
  { id: "l2", name: "Riyadh Business Apartment", city: "Riyadh", status: "Live", nightlyRate: 430 },
  { id: "l3", name: "Makkah Premium Room", city: "Makkah", status: "Pending Review", nightlyRate: 610 },
];

export default function HostListingsPage() {
  return (
    <PageScaffold
      title="Host Listings"
      description="Create, review, and manage your listing inventory and pricing."
    >
      <RoleGuard allowed={["host"]}>
        <RoleWorkspace
          role="host"
          title="Listing Manager"
          description="Your properties, publication status, and pricing overview."
        >
          <div className="mb-3">
            <Button className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90">
              Add New Listing
            </Button>
          </div>
          <div className="space-y-2">
            {HOST_LISTINGS.map((listing) => (
              <article key={listing.id} className="rounded-lg border border-gray-200 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-900">{listing.name}</p>
                    <p className="text-xs text-gray-500">{listing.city}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">{listing.status}</p>
                    <p className="text-sm font-medium text-gray-900">
                      SAR {listing.nightlyRate.toLocaleString()}/night
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
