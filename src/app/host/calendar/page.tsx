import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function HostCalendarPage() {
  return (
    <PageScaffold
      title="Host Calendar"
      description="Manage availability, blocked dates, and booking occupancy."
    >
      <RoleGuard allowed={["host"]}>
        <RoleWorkspace
          role="host"
          title="Availability Calendar"
          description="Mock monthly grid for booking and block date management."
        >
          <div className="grid grid-cols-7 gap-2 text-center text-xs font-medium text-gray-500">
            {DAYS.map((day) => (
              <div key={day} className="py-2">
                {day}
              </div>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-7 gap-2">
            {Array.from({ length: 35 }).map((_, idx) => {
              const day = idx + 1;
              const booked = [5, 6, 12, 18, 23].includes(day);
              const blocked = [9, 10, 28].includes(day);
              return (
                <button
                  key={idx}
                  type="button"
                  className={`h-10 rounded-md border text-xs ${
                    booked
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : blocked
                        ? "border-gray-300 bg-gray-100 text-gray-500"
                        : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {day <= 31 ? day : ""}
                </button>
              );
            })}
          </div>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
