# Madinah Spaces Frontend Implementation Blueprint

This blueprint is based on `MADINAH SPACES v2 1.md` and defines how to deliver the full frontend system without missing scope.

## 1) Build Principles

- Keep current visual design direction and component reuse.
- Implement module-by-module with stable route structure.
- Use strict TypeScript domain types per module.
- Use accessibility-first UI (semantic markup, keyboard, aria, focus management).
- Keep responsive parity across mobile, tablet, desktop.
- Build API-ready contracts now, wire backend later.

## 2) Frontend Route Architecture (Target)

```text
src/app/
  (public)/
    page.tsx
    search/page.tsx
    hotel/[id]/page.tsx
    flights/page.tsx
    transport/page.tsx
    ziyarah/page.tsx
  (pilgrim)/
    dashboard/page.tsx
    profile/page.tsx
    bookings/page.tsx
    bookings/[id]/page.tsx
    wallet/page.tsx
    reviews/page.tsx
    support/disputes/page.tsx
    support/disputes/[id]/page.tsx
  (host)/
    host/dashboard/page.tsx
    host/listings/page.tsx
    host/listings/new/page.tsx
    host/bookings/page.tsx
    host/calendar/page.tsx
    host/payouts/page.tsx
    host/resolution/page.tsx
  (supplier)/
    supplier/dashboard/page.tsx
    supplier/inventory/page.tsx
    supplier/performance/page.tsx
    supplier/contracts/page.tsx
  (agent)/
    agent/dashboard/page.tsx
    agent/verification/page.tsx
    agent/bookings/page.tsx
    agent/groups/page.tsx
    agent/white-label/page.tsx
    agent/api/page.tsx
  (ops)/
    ops/control-tower/page.tsx
    ops/disputes/page.tsx
    ops/notifications/page.tsx
    ops/documents/page.tsx
  (compliance)/
    compliance/audit/page.tsx
    compliance/privacy-requests/page.tsx
    compliance/sanctions/page.tsx
  (analytics)/
    analytics/executive/page.tsx
    analytics/revenue/page.tsx
    analytics/operations/page.tsx
    analytics/suppliers/page.tsx
    analytics/agents/page.tsx
  (monitoring)/
    monitoring/system/page.tsx
    monitoring/apis/page.tsx
    monitoring/incidents/page.tsx
```

## 3) Module-to-Frontend Mapping

## Core (1-11)

- **2 User Management**: login/register/forgot/reset, MFA UI, sessions, device management.
- **3 RBAC**: role-aware layouts, guard components, permission-based nav.
- **4 Pilgrim Profile**: personal info, passport OCR UI, language/notification preferences.
- **5 Search & Discovery**: advanced filter drawers, map mode, sort presets, recent searches.
- **6 Booking**: booking funnel (selection -> traveler details -> review -> confirmation).
- **7 Payment**: method selection, 3DS pending/success/fail states, invoice pages.
- **8 Gov Integration**: permit/visa/health status widgets and issue states.
- **9 Wallet**: permit QR, visa docs, vouchers, invoices.
- **10 Post-Booking**: modify dates/services, cancellation breakdown, waitlist UI.
- **11 Reviews**: write review flow, category ratings, moderation status.

## Accommodation (12-14)

- **12 Host Portal**: onboarding, listing wizard, pricing, calendar, payouts.
- **13 Supplier Mgmt**: supplier dashboard, contract status, performance cards.
- **14 Inventory**: room-type inventory matrix, price calendar, block dates.

## Travel Services (15-17)

- **15 Flights**: flight results, fare family cards, ancillary selections.
- **16 Transport**: route options, vehicle recommendation, trip tracking.
- **17 Ziyarah**: tours catalog, details, booking, ritual guidance content.

## B2B (18-20)

- **18 Agent Portal**: wholesale booking and group management.
- **19 Agent Verification**: document upload, verification states.
- **20 External API/White-label**: key management screens, API usage, webhook history.

## Operations (21-24)

- **21 Control Tower**: live counters, map heat views, queue cards.
- **22 Notifications**: templates, channels, delivery analytics.
- **23 Disputes**: case lifecycle, evidence panel, decision actions.
- **24 DMS**: secure vault, status timelines, bulk uploads.

## Supporting (25-27)

- **25 Analytics**: KPI dashboards and report exports.
- **26 Audit/Compliance**: immutable log explorer, approval workflows, privacy requests.
- **27 Monitoring**: service health, API status, incident timeline.

## 4) UI System Standards (Pixel Perfect)

- Use shared spacing scale and container widths.
- Use reusable cards, badges, tabs, filter controls, and data-table primitives.
- Establish consistent empty/loading/error states.
- Build skeleton states for all media and table-heavy screens.
- Keep typography hierarchy consistent across all role portals.
- Ensure AR/EN and RTL/LTR support across all screens.

## 5) Delivery Phases

### Phase A (Current Product Completion)

- Harden landing/search/hotel detail to production quality.
- Build booking flow + wallet + post-booking basics.
- Deliver full pilgrim-facing MVP.

### Phase B (Marketplace Enablement)

- Host portal + supplier inventory + flight/transport/ziyarah product pages.
- Introduce full document workflows and dispute center.

### Phase C (B2B + Operations)

- Agent portal + verification + white-label management.
- Control tower, notification center, and operations queues.

### Phase D (Enterprise Governance)

- Analytics dashboards, audit/compliance UIs, monitoring consoles.
- Final performance/quality pass and accessibility certification.

## 6) Definition of Done (Per Module)

- Route and navigation complete.
- Responsive screens for all major breakpoints.
- Loading/error/empty states complete.
- Accessibility checks passed.
- Type-safe data contracts.
- Mock data and API adapters ready.
- Visual QA against target design completed.

## 7) Immediate Next Build Order (Recommended)

1. Booking funnel pages and shared checkout components.
2. Pilgrim dashboard + bookings list/details.
3. Wallet page with document cards and status chips.
4. Review submission flow with multi-category rating.
5. Dispute submission and tracking pages.

