import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";
import { WHITE_LABEL_THEME } from "@/data/mock/integrations";

export default function WhiteLabelBrandingPage() {
  return (
    <PageScaffold
      title="White-Label Branding"
      description="Configure brand identity, colors, logo, and domain settings for partner storefronts."
    >
      <RoleGuard allowed={["agent"]}>
        <RoleWorkspace
          role="agent"
          title="Branding Controls"
          description="Theme setup and preview for your white-label booking experience."
        >
          <div className="grid gap-3 lg:grid-cols-[1.2fr_1fr]">
            <section className="rounded-xl border border-gray-200 p-4">
              <h3 className="text-sm font-semibold text-gray-900">Theme Settings</h3>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <label className="text-xs text-gray-600">
                  Brand Name
                  <input
                    className="mt-1 h-10 w-full rounded-md border border-gray-200 px-3 text-sm text-gray-900"
                    defaultValue={WHITE_LABEL_THEME.brandName}
                  />
                </label>
                <label className="text-xs text-gray-600">
                  Locale
                  <input
                    className="mt-1 h-10 w-full rounded-md border border-gray-200 px-3 text-sm text-gray-900"
                    defaultValue={WHITE_LABEL_THEME.locale}
                  />
                </label>
                <label className="text-xs text-gray-600">
                  Primary Color
                  <input
                    className="mt-1 h-10 w-full rounded-md border border-gray-200 px-3 text-sm text-gray-900"
                    defaultValue={WHITE_LABEL_THEME.primaryColor}
                  />
                </label>
                <label className="text-xs text-gray-600">
                  Accent Color
                  <input
                    className="mt-1 h-10 w-full rounded-md border border-gray-200 px-3 text-sm text-gray-900"
                    defaultValue={WHITE_LABEL_THEME.accentColor}
                  />
                </label>
                <label className="text-xs text-gray-600 sm:col-span-2">
                  Logo URL
                  <input
                    className="mt-1 h-10 w-full rounded-md border border-gray-200 px-3 text-sm text-gray-900"
                    defaultValue={WHITE_LABEL_THEME.logoUrl}
                  />
                </label>
                <label className="text-xs text-gray-600 sm:col-span-2">
                  Custom Domain
                  <input
                    className="mt-1 h-10 w-full rounded-md border border-gray-200 px-3 text-sm text-gray-900"
                    defaultValue={WHITE_LABEL_THEME.domain}
                  />
                </label>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90">
                  Save Branding
                </Button>
                <Button variant="outline" className="rounded-md">
                  Publish Theme
                </Button>
              </div>
            </section>

            <section className="rounded-xl border border-gray-200 p-4">
              <h3 className="text-sm font-semibold text-gray-900">Live Preview</h3>
              <div className="mt-3 overflow-hidden rounded-lg border border-gray-200">
                <div
                  className="p-3 text-white"
                  style={{ backgroundColor: WHITE_LABEL_THEME.primaryColor }}
                >
                  <p className="text-sm font-semibold">{WHITE_LABEL_THEME.brandName}</p>
                  <p className="text-xs opacity-90">Trusted pilgrimage booking partner</p>
                </div>
                <div className="space-y-2 bg-white p-3">
                  <div className="rounded-md bg-gray-100 p-2 text-xs text-gray-700">
                    Search stays, flights, and transport
                  </div>
                  <button
                    type="button"
                    className="w-full rounded-md px-3 py-2 text-xs font-medium text-white"
                    style={{ backgroundColor: WHITE_LABEL_THEME.accentColor }}
                  >
                    Continue Booking
                  </button>
                </div>
              </div>
            </section>
          </div>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
