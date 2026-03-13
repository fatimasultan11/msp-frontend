# MADINAH SPACES Module Checklist (Done vs Missing)

This checklist compares `MADINAH SPACES v2 1.md` against current frontend implementation and marks each module by spec-completeness.

Legend:
- `Done` = frontend covers the full spec behavior/flows
- `Partial` = major UI exists but important spec behaviors are still missing
- `Missing` = module not represented in frontend

| # | Module | Status | What is still missing for full spec parity |
|---|---|---|---|
| 1 | System Architecture & Infrastructure | Partial | Next concrete UI tasks: (1) service-topology map shell, (2) deploy-change vs incident correlation timeline, (3) environment capacity planning panel (prod/stage). |
| 2 | User Management & Authentication | Partial | Next concrete UI tasks: (1) MFA enrollment/challenge screen set, (2) session-timeout policy simulator, (3) account risk-hardening checklist panel. |
| 3 | RBAC | Partial | Next concrete UI tasks: (1) per-screen permission matrix preview, (2) deny-reason surface on restricted actions, (3) policy-diff approval timeline view. |
| 4 | Pilgrim Registration & Profile | Partial | Next concrete UI tasks: (1) OCR-first wizard with confidence/review step, (2) profile governance consent/history panel, (3) language lifecycle fallback states. |
| 5 | Search & Discovery Engine | Partial | Next concrete UI tasks: (1) geo-scoring explanation drawer, (2) conversational search intent stepper, (3) fallback/no-inventory suggestion matrix. |
| 6 | Booking Management | Partial | Next concrete UI tasks: (1) pre-payment compliance branch simulator, (2) package-level orchestration board, (3) exception replay controls for failed branches. |
| 7 | Payment Processing System | Partial | Next concrete UI tasks: (1) reconciliation/settlement dashboard shell, (2) fraud adjudication queue controls, (3) chargeback evidence timeline panel. |
| 8 | Government Integration Layer | Partial | Next concrete UI tasks: (1) per-API failure playbook switcher, (2) queue SLA timer grid, (3) escalation ladder with retry-history drilldown. |
| 9 | Digital Nusk Wallet | Partial | Next concrete UI tasks: (1) end-to-end permit/visa/ticket lifecycle board, (2) share-permission template selector, (3) document expiry/renewal campaign panel. |
| 10 | Post-Booking Lifecycle Management | Partial | Next concrete UI tasks: (1) policy rule simulator for modify/cancel/add-service, (2) timed waitlist automation controls, (3) compensation outcome matrix view. |
| 11 | Review & Rating System | Partial | Next concrete UI tasks: (1) ranking-impact analytics panel, (2) host-dispute linkage timeline, (3) moderation policy calibration controls. |
| 12 | Individual Host Portal | Partial | Next concrete UI tasks: (1) evidence adjudication workspace, (2) payout exception triage queue, (3) compliance breach remediation checklist. |
| 13 | Supplier Management | Partial | Next concrete UI tasks: (1) enforcement orchestration board, (2) settlement dispute workflow shell, (3) penalty waiver/appeal review panel. |
| 14 | Inventory Management | Partial | Next concrete UI tasks: (1) channel-by-channel auto-resolution scoring, (2) supplier-wide rollback simulator, (3) conflict replay timeline with outcome tags. |
| 15 | Flight Booking System | Partial | Next concrete UI tasks: (1) seat-map interaction shell, (2) PNR/ticketing lifecycle timeline, (3) tiered GDS/LCC/charter fallback matrix view. |
| 16 | Transportation Management | Partial | Next concrete UI tasks: (1) live GPS timeline shell, (2) crowd/route orchestration heat-state panel, (3) transfer reassignment impact summary board. |
| 17 | Ziyarah & Spiritual Content | Partial | Next concrete UI tasks: (1) Mina GPS crowd telemetry shell, (2) offline multilingual content state pack, (3) guided route safety fallback panel. |
| 18 | B2B Agent Portal | Partial | Next concrete UI tasks: (1) manifest-level batch validation board, (2) settlement reconciliation controls, (3) client SLA analytics by agency panel. |
| 19 | B2B Agent Verification | Partial | Next concrete UI tasks: (1) false-positive appeal packet workflow, (2) reviewer workload balancing board, (3) sanctions decision audit timeline. |
| 20 | External API & White-Label | Partial | Next concrete UI tasks: (1) per-key quota-tier policy controls, (2) rotation-policy automation states, (3) tenant theme publish approval lane. |
| 21 | Hajj Control Tower Dashboard | Partial | Next concrete UI tasks: (1) live map/timeline telemetry shell, (2) ministry escalation workflow board, (3) stream-to-stream dependency impact panel. |
| 22 | Automated Messaging & Notifications | Partial | Next concrete UI tasks: (1) template version governance panel, (2) campaign segmentation studio shell, (3) delivery analytics drilldown by channel. |
| 23 | Dispute Resolution Centre | Partial | Next concrete UI tasks: (1) compensation-policy engine simulator, (2) cross-role arbitration evidence console, (3) SLA breach escalation analytics panel. |
| 24 | Document Management System | Partial | Next concrete UI tasks: (1) anonymisation policy-pack selector, (2) per-document attestation generation surface, (3) cross-role attestation review queue shell. |
| 25 | Analytics & Business Intelligence | Partial | Next concrete UI tasks: (1) scheduled-report cadence + approval state controls, (2) lineage/provenance panel, (3) policy-bound export approval queue shell. |
| 26 | Audit & Compliance System | Partial | Next concrete UI tasks: (1) policy pack/version governance workspace, (2) cross-case evidence graph shell, (3) compliance decision replay timeline panel. |
| 27 | Performance Monitoring | Partial | Next concrete UI tasks: (1) pager policy scheduling UI, (2) escalation ladder analytics panel, (3) post-incident retro workflow board. |

## Coverage Summary

- Done: `0`
- Partial: `27`
- Missing: `0`

No module is missing from frontend coverage, but all modules still require additional depth to be considered fully spec-complete.

## Latest Depth Refresh

Latest targeted parity wave updated Modules 2, 5, 6, 8, 22, and 27 with additional mock-only UI depth:
- Auth: social sign-in shells, lockout simulation, and session/device management screen.
- Search: Haram-distance and proximity controls with permit/instant/haram-view filtering.
- Booking lifecycle: full extended state coverage in mock data and status surfaces.
- Gov integrations: fallback/degraded orchestration controls and recovery matrix visibility.
- Notifications: fallback policy management and delivery retry/dead-letter actions.
- Monitoring: synthetic probes and recovery-mode operational controls.

Additional follow-up pass updated Modules 3 and 7:
- RBAC: critical-approval timeout simulation and stronger governance workflow coverage.
- Payments: broader payment rails + 3DS challenge/manual-review UX state realism.

Latest focused wave updated Modules 11 and 24:
- Reviews: moderation SLA breach/restore controls and appeal resolution outcomes in ops moderation.
- Documents: governance states (active/legal hold/scheduled deletion), retention metadata, and document access audit trail.

Latest focused wave updated Modules 12 and 13:
- Host: onboarding compliance automation states and resolution-center SLA/escalation visibility.
- Supplier: onboarding fallback states, penalty automation thresholds, and contract dual-approval governance state.

Latest focused wave updated Modules 15 and 16:
- Flights: operational fallback modes and disruption/re-accommodation queue actions.
- Transport: dispatch fallback modes and disruption reassignment workflows.

Latest focused wave updated Modules 17 and 21:
- Ziyarah: fallback modes and disruption resolution actions for tour continuity.
- Control Tower: protocol-mode switching, incident lifecycle actions, and drill-state playbook controls.

Latest focused wave updated Modules 18 and 20:
- Agent Portal: booking-desk queue fallback modes and disruption action controls.
- Developer/API: contract fallback modes plus webhook recovery/replay diagnostic controls.

Latest focused wave updated Modules 19 and 23:
- Agent Verification: adjudication lane + sanctions/SLA controls with committee escalation actions.
- Disputes: escalation queue modes, lifecycle state transitions, and severity-to-SLA matrix.

Latest focused wave updated Modules 14 and 25:
- Inventory: conflict-mode controls, overbooking policy selection, and recovery action queue.
- Analytics/BI: drilldown dimension controls and export governance state handling.

Latest focused wave updated Modules 26 and 27:
- Compliance: privacy/sanctions decision-depth modes with adjudication action surfaces.
- Monitoring: on-call routing simulation and incident alert timeline depth.

Latest focused wave updated Modules 1 and 24:
- Infrastructure UX: observability control-plane and SLO/error-budget dashboard surfaces.
- Documents: policy-deletion orchestration flow (request/approve/execute/cancel) with audit-trail updates.

Gap-compression sweep implemented top concrete tasks:
- Module 20: quota-tier + key-policy automation controls added in API Keys.
- Module 25: scheduled-report governance controls and provenance panel added in BI.
- Module 24: anonymisation policy-pack selector and deletion attestation actions added in Documents.

Final checklist normalization:
- All 27 module rows now use the same "Next concrete UI tasks: (1) ... (2) ... (3) ..." format.
