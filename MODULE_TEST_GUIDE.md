# Madinah Spaces Module Test Guide

This project currently has frontend coverage for all 27 product modules, but the module checklist still marks every module as `Partial` against `MADINAH SPACES v2 1.md`.

## Quick Start

1. Run the app with `npm run dev`.
2. Open `http://localhost:3000/portal`.
3. Use the role switcher to activate the role needed for each module.
4. For quality checks, run `npm run lint` and `npm run build`.

## Current Test Style

- Automated test suites are not configured in `package.json` yet.
- Validation is mostly manual smoke testing plus `lint` and `build`.
- Most module pages are mock-driven, so testing should focus on UI states, role gating, state transitions, and action feedback messages.

## Module Matrix

| # | Module | Main Route(s) | Role | Smoke Test |
|---|---|---|---|---|
| 1 | System Architecture & Infrastructure | `/monitoring/system`, `/monitoring/apis`, `/monitoring/incidents` | `ops` | Verify observability cards render, mode selectors change state, and incident actions show feedback. |
| 2 | User Management & Authentication | `/auth/login`, `/auth/register`, `/profile`, `/profile/security` | `pilgrim` | Test login risk modes, MFA toggle, failed-attempt lockout, and profile/security forms. |
| 3 | RBAC | `/portal`, `/ops/rbac/approvals`, `/ops/access/users` | `ops` | Switch roles, confirm guarded pages change access, and approval actions update visible state/messages. |
| 4 | Pilgrim Registration & Profile | `/auth/register`, `/profile` | `pilgrim` | Complete registration flow, edit profile fields, and verify consent/language/profile states render correctly. |
| 5 | Search & Discovery Engine | `/search`, `/hotel/[id]` | `pilgrim` | Use filters, search intents, fallback states, and confirm detail pages open from results. |
| 6 | Booking Management | `/bookings`, `/bookings/checkout`, `/bookings/manage`, `/bookings/confirmation/[reference]` | `pilgrim` | Create a booking path, review checkout states, modify/manage a booking, and confirm status messaging. |
| 7 | Payment Processing System | `/bookings/checkout`, `/analytics/revenue` | `pilgrim`, `ops` | Exercise payment method/risk states in checkout and confirm revenue/payment analytics render. |
| 8 | Government Integration Layer | `/gov/integrations`, `/dashboard` | `ops`, `pilgrim` | Trigger sync/retry actions, switch degraded/fallback states, and verify permit-related status changes. |
| 9 | Digital Nusk Wallet | `/wallet` | `pilgrim` | Open wallet items, test share/download actions, and verify lifecycle or expiry-related states. |
| 10 | Post-Booking Lifecycle Management | `/bookings/manage`, `/dashboard` | `pilgrim` | Test reschedule/cancel/add-service controls and confirm outcome states/messages update correctly. |
| 11 | Review & Rating System | `/reviews`, `/ops/reviews/moderation` | `pilgrim`, `ops` | Submit or inspect reviews, then test moderation/escalation controls in ops. |
| 12 | Individual Host Portal | `/host/dashboard`, `/host/listings`, `/host/bookings`, `/host/payouts`, `/host/resolution`, `/host/performance` | `host` | Verify listing, booking, payout, onboarding, and resolution flows all render and interactive controls respond. |
| 13 | Supplier Management | `/supplier/dashboard`, `/supplier/onboarding`, `/supplier/contracts`, `/supplier/performance` | `supplier` | Test onboarding and contract actions, review KPI tables, and confirm governance/approval states. |
| 14 | Inventory Management | `/supplier/inventory` | `supplier` | Change inventory conflict/recovery controls and verify tables, status tags, and action feedback. |
| 15 | Flight Booking System | `/flights` | `pilgrim` | Search/select flights, inspect disruption/fallback UI, and confirm booking-related state changes. |
| 16 | Transportation Management | `/transport` | `pilgrim` | Test transfer selection, reassignment/disruption controls, and verify route/dispatch summaries update. |
| 17 | Ziyarah & Spiritual Content | `/ziyarah` | `pilgrim` | Browse routes/content packs, toggle fallback states, and confirm multilingual or offline states render. |
| 18 | B2B Agent Portal | `/agent/dashboard`, `/agent/bookings`, `/agent/packages`, `/agent/leads`, `/agent/commissions` | `agent` | Validate booking desk, package, lead, and commission screens with action feedback on each page. |
| 19 | B2B Agent Verification | `/agent/verification` | `agent` | Test verification review actions, appeal/escalation states, and decision/audit messaging. |
| 20 | External API & White-Label | `/developer/portal`, `/developer/keys`, `/developer/webhooks`, `/whitelabel/branding` | `agent` | Create/rotate/revoke keys, test quota policy controls, inspect webhook recovery UI, and review branding states. |
| 21 | Hajj Control Tower Dashboard | `/ops/control-tower`, `/ops/control-tower/protocols` | `ops` | Switch protocol/playbook states, verify incident controls, and inspect telemetry/impact surfaces. |
| 22 | Automated Messaging & Notifications | `/ops/notifications`, `/ops/notifications/templates`, `/ops/notifications/delivery`, `/ops/notifications/preferences` | `ops` | Edit templates/preferences, test retry/dead-letter controls, and verify channel-specific status surfaces. |
| 23 | Dispute Resolution Centre | `/support/disputes`, `/support/disputes/[id]`, `/host/resolution` | `ops`, `host` | Open a dispute, test escalation/decision actions, and confirm lifecycle/SLA indicators update. |
| 24 | Document Management System | `/documents` | `pilgrim` | Upload a document, generate a share link, change governance state, and walk through deletion orchestration. |
| 25 | Analytics & Business Intelligence | `/analytics/bi`, `/analytics/executive`, `/analytics/operations`, `/analytics/revenue`, `/analytics/agents`, `/analytics/suppliers` | `ops` | Test drilldowns, exports, scheduled reports, and confirm dashboard tables/cards react to control changes. |
| 26 | Audit & Compliance System | `/compliance/audit`, `/compliance/log-explorer`, `/compliance/privacy-requests`, `/compliance/sanctions` | `compliance` | Verify audit queues, privacy request actions, sanctions decisions, and log/explorer filters. |
| 27 | Performance Monitoring | `/monitoring/system`, `/monitoring/incidents`, `/monitoring/apis` | `ops` | Test alerting/simulation controls, incident transitions, and confirm monitoring timelines or status panels respond. |

## Suggested Full Pass

1. Start at `/portal` and test by role: `pilgrim`, `host`, `agent`, `supplier`, `ops`, `compliance`.
2. For each module page, verify:
   - page loads without crash
   - role access is correct
   - every visible button/select/toggle changes UI state or shows feedback
   - empty/loading/error states work where present
   - mock data refreshes or updates as expected
3. Finish with `npm run lint` and `npm run build`.

## Recommended Completion Order

If you want full spec parity with the markdown, implement in this order:

1. Core pilgrim journey: Modules 2, 4, 5, 6, 7, 8, 9, 10
2. Operations backbone: Modules 3, 21, 22, 23, 26, 27
3. Supply-side operations: Modules 12, 13, 14, 15, 16, 17, 18, 19, 20
4. Governance and insight depth: Modules 1, 11, 24, 25

That order gives you the biggest visible parity gain first while keeping role-based workflows coherent.
