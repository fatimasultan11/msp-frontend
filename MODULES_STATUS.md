# Madinah Spaces — Module Status & Working Functionality

This document tracks **what is implemented**, **what has data (mock or API)**, and **what remains to be built**. It aligns with `modules.md` and `madinah_SRD_v1.pdf` (requirement IDs [MODULE-###], [AUTH-001], etc.).

**Legend**

| Status | Meaning |
|--------|--------|
| ✅ Implemented | Built and working (with mock or real data) |
| 🟡 Partial | Partially built or UI-only, needs backend/logic |
| ⬜ Not started | Not yet implemented |

---

## 1. Core Platform Modules

| Module | Status | Data | Working functionality |
|--------|--------|------|------------------------|
| **System Architecture & Infrastructure** | 🟡 Partial | — | Next.js app, env config, axios client, JWT token storage. No K8s/API Gateway (backend). |
| **User Management & Authentication** | ✅ Implemented | Mock | Login, Register, JWT in localStorage, logout, auth events. No MFA. SRD: [AUTH-001] etc. |
| **RBAC (Role-Based Access Control)** | ⬜ Not started | — | No admin roles; single pilgrim flow. |
| **Pilgrim Registration & Profile** | 🟡 Partial | Mock | Register form (name, email, password, phone). No profile page or document upload. |
| **Search & Discovery Engine** | 🟡 Partial | Mock | Landing search widget (Stays, Flights, Transport, Umrah, Activities). `/search` placeholder. No real search API. |
| **Booking Management** | ⬜ Not started | — | No booking flow or confirmation. |
| **Payment Processing System** | ⬜ Not started | — | Excluded from prototype. |
| **Government Integration Layer** | ⬜ Not started | — | Excluded from prototype. |
| **Digital Nusk Wallet** | ⬜ Not started | — | — |
| **Post-Booking Lifecycle Management** | ⬜ Not started | — | — |
| **Review & Rating System** | 🟡 Partial | Mock | Reviews section on landing (mock JSON). No submit or moderation. |

---

## 2. Accommodation Modules

| Module | Status | Data | Working functionality |
|--------|--------|------|------------------------|
| **Individual Host Portal** | ⬜ Not started | — | — |
| **Supplier Management (Hotels/Transport)** | ⬜ Not started | — | — |
| **Inventory Management** | ⬜ Not started | — | — |

---

## 3. Travel Services Modules

| Module | Status | Data | Working functionality |
|--------|--------|------|------------------------|
| **Flight Booking System** | ⬜ Not started | — | Flight tab in search widget only (UI). |
| **Transportation Management** | 🟡 Partial | — | Transport tab in search widget; no booking. |
| **Ziyarah & Spiritual Content** | 🟡 Partial | — | “Ziyarah” in services strip and footer links; no content pages. |

---

## 4. B2B Modules

| Module | Status | Data | Working functionality |
|--------|--------|------|------------------------|
| **B2B Agent Portal** | ⬜ Not started | — | Excluded from prototype. |
| **B2B Agent Verification** | ⬜ Not started | — | — |
| **External API & White-Label** | ⬜ Not started | — | — |

---

## 5. Operations Modules

| Module | Status | Data | Working functionality |
|--------|--------|------|------------------------|
| **Hajj Control Tower Dashboard** | ⬜ Not started | — | — |
| **Automated Messaging & Notifications** | ⬜ Not started | — | — |
| **Dispute Resolution Centre** | ⬜ Not started | — | — |
| **Document Management System** | ⬜ Not started | — | — |

---

## 6. Supporting Modules

| Module | Status | Data | Working functionality |
|--------|--------|------|------------------------|
| **Analytics & Business Intelligence** | ⬜ Not started | — | — |
| **Audit & Compliance System** | ⬜ Not started | — | — |
| **Performance Monitoring** | ⬜ Not started | — | — |

---

## 7. Frontend Features (Landing & UX)

| Feature | Status | Data | Notes |
|---------|--------|------|--------|
| **Landing page** | ✅ Implemented | Mock | Promo bar, header, hero, search widget, service strip, featured destinations, promotions, flights/hotels cards, reviews, newsletter, footer. |
| **Auth (login/register)** | ✅ Implemented | Mock | Forms, validation, token storage, redirect. |
| **Language (EN/AR)** | ✅ Implemented | — | Locale store (Zustand), `dir`/`lang` sync, header switcher. Messages in `src/lib/i18n/messages.ts`. |
| **Responsive layout** | ✅ Implemented | — | Tailwind breakpoints; mobile-friendly nav and sections. |
| **Mock data switch** | ✅ Implemented | — | `NEXT_PUBLIC_USE_MOCK_DATA`; swap to API via `NEXT_PUBLIC_API_URL` when backend is ready. |

---

## 8. Data & API Readiness

| Area | Source | Location | Ready for API swap |
|------|--------|----------|--------------------|
| Auth | Mock | `src/lib/api/auth-api.ts` | Yes: set `useMockData: false`, use same endpoints. |
| Destinations | Mock | `src/data/mock/index.ts` + `landing-api.ts` | Yes. |
| Promotions | Mock | Same | Yes. |
| Reviews | Mock | Same | Yes. |

---

## 9. Summary Counts

- **Total modules (from modules.md):** 27  
- **Implemented (with working UI/data):** 1 (User Management & Authentication).  
- **Partial (UI or mock only):** 8 (Infrastructure, Pilgrim Registration, Search & Discovery, Review & Rating, Transport, Ziyarah, plus landing/auth/i18n).  
- **Not started:** 18.  

**Next steps (prototype completion):**  
Search results page, simple booking flow (mock), and profile/dashboard placeholder will move more modules to ✅ or 🟡.
