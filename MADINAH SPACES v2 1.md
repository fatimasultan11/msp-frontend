**MADINAH SPACES - ALL MODULES LIST**

**COMPLETE MODULE LIST (New Version)**

**CORE PLATFORM MODULES**

1.  System Architecture & Infrastructure

2.  User Management & Authentication

3.  RBAC (Role-Based Access Control)

4.  Pilgrim Registration & Profile

5.  Search & Discovery Engine

6.  Booking Management

7.  Payment Processing System

8.  Government Integration Layer

9.  Digital Nusk Wallet

10. Post-Booking Lifecycle Management

11. Review & Rating System

**ACCOMMODATION MODULES**

12. Individual Host Portal

13. Supplier Management (Hotels/Transport)

14. Inventory Management

**TRAVEL SERVICES MODULES**

15. Flight Booking System

16. Transportation Management

17. Ziyarah & Spiritual Content

**B2B MODULES**

18. B2B Agent Portal

19. B2B Agent Verification

20. External API & White-Label

**OPERATIONS MODULES**

21. Hajj Control Tower Dashboard

22. Automated Messaging & Notifications

23. Dispute Resolution Centre

24. Document Management System

**SUPPORTING MODULES**

25. Analytics & Business Intelligence

26. Audit & Compliance System

27. Performance Monitoring

**DETAILED MODULE WORKING**

**MODULE 1: SYSTEM ARCHITECTURE & INFRASTRUCTURE**

**Purpose**

Provides the foundational cloud-native infrastructure for the entire
platform.

**Key Components**

**1. Kubernetes Cluster**

-   Deployed across minimum 2 availability zones (AWS/GCP/Azure)

-   Auto-scaling triggers at 70% CPU/memory utilization

-   Can scale to 10x normal peak load during Hajj season

-   99.9% uptime guarantee (max 43 minutes downtime/month)

**2. API Gateway**

-   Single entry point for all client requests

-   Technologies: Kong, AWS API Gateway, or Istio

-   Functions:

    -   JWT/OAuth2 authentication

    -   Rate limiting per client

    -   Request routing

    -   Response caching

**3. Service Mesh**

-   Provides:

    -   Service discovery

    -   Circuit breaking

    -   Retry logic with exponential backoff

    -   Observability and monitoring

**4. Polyglot Persistence Strategy**

-   **PostgreSQL**: Transactional data (bookings, users, payments)

-   **Redis**: Caching and session management

-   **Elasticsearch**: Search indexing and fast retrieval

**5. Microservices Architecture**

-   Event-driven design

-   No monolithic components permitted

-   Each service independently deployable

-   Inter-service communication via message queue

**Performance Targets**

-   API response: \<200ms at 95th percentile

-   Search results: \<3 seconds on 4G

-   Booking completion: \<10 seconds end-to-end

-   Support 10,000 concurrent users sustained

-   Load tested for 100,000 concurrent users before Hajj

**MODULE 2: USER MANAGEMENT & AUTHENTICATION**

**Purpose**

Manages all user accounts, authentication, and session management across
4 user types.

**User Types**

**1. Pilgrim (Guest)**

-   Entry: Mobile app, PWA, Web portal

-   Authentication: Email/mobile + password + optional MFA

-   Session timeout: 30 days (remember me)

-   Registration methods:

    -   Email address

    -   Mobile number

    -   Social login (Google, Apple)

**2. Individual Host**

-   Entry: hosts.madinahspaces.com / Host mobile app

-   Authentication: Email + password + mandatory MFA

-   Session timeout: 60 minutes inactivity

-   Must verify identity before listing properties

**3. B2B Agent**

-   Entry: agents.madinahspaces.com / Agent mobile app

-   Authentication: Company email + password + mandatory MFA + 2FA

-   Session timeout: 60 minutes inactivity

-   Requires business verification

**4. Supplier**

-   Entry: suppliers.madinahspaces.com

-   Authentication: Email + password + MFA

-   Session timeout: 60 minutes inactivity

-   For hotels, transport companies, tour operators

**Authentication Features**

**JWT Token System**

-   Maximum 24-hour expiry

-   Refresh tokens are single-use

-   Rotated on each use

-   OAuth2 for all API endpoints

**Security Measures**

-   Account lock after 5 failed login attempts

-   Password requirements:

    -   Admin: 14+ characters, rotation every 90 days

    -   Pilgrim: 8+ characters, uppercase + lowercase + number + special

-   All sessions use TLS 1.2 minimum (1.3 recommended)

**Profile Data Captured**

-   Full name

-   Nationality

-   Passport number and expiry

-   Date of birth

-   Country of residence

-   Preferred language

-   Pilgrim type (Hajj/Umrah/Both)

**MODULE 3: RBAC (ROLE-BASED ACCESS CONTROL)**

**Purpose**

Enforces strict permission system for all admin users with 7 distinct
roles.

**Admin Roles**

**1. Super Admin**

-   Can create/modify/deactivate all admin accounts

-   Access to all system functions

-   Cannot edit or delete audit logs

-   Requires hardware token for MFA

**2. Operations Manager**

-   Monitors Hajj Control Tower dashboard

-   Manages supplier performance

-   Handles emergency protocols during Hajj peak

-   Access to real-time booking maps

**3. Customer Support Agent**

-   Handles pilgrim inquiries

-   Manages booking modifications

-   Limited refund authority

-   Access to pilgrim profiles and booking history

**4. Trust & Safety Analyst**

-   Reviews fraud alerts

-   Investigates suspicious transactions

-   Manages content moderation queue

-   Requires VPN for remote access

**5. Finance Manager**

-   Approves refunds over SAR 50,000 (requires two-person auth)

-   Manages commission settlements

-   Access to financial dashboards

-   Requires hardware token for MFA

-   Requires VPN for remote access

**6. B2B Partnerships Manager**

-   Manages B2B agent verification

-   Monitors agent performance

-   Handles partnership agreements

-   Access to wholesale pricing

**7. Compliance & Regulatory Officer**

-   Monitors regulatory compliance

-   Manages data privacy requests (GDPR, PDPL)

-   Handles Ministry escalations

-   Requires hardware token for MFA

-   Requires VPN for remote access

**Two-Person Authorization Required For**

-   Refunds over SAR 50,000

-   Permanent account deletion

-   Supplier permanent ban

-   Government API credential changes

-   Platform pricing changes

-   Bulk data exports over 10,000 records

-   Admin role changes

**Audit Logging**

**All admin actions logged with:**

-   User ID and role

-   Timestamp (UTC millisecond precision)

-   Action type

-   Affected data

-   Before/after values

-   IP address

-   Device fingerprint

**Log Retention:**

-   Financial logs: 7 years

-   User data access logs: 3 years

-   Account action logs: 7 years

-   Stored in isolated, immutable system

-   Cannot be edited/deleted by anyone including Super Admin

**Account Security**

-   Dormant accounts (60 days no login) auto-suspended

-   Employee departure: account deactivated within 4 hours

-   VPN required for Trust & Safety, Finance, Compliance roles

**MODULE 4: PILGRIM REGISTRATION & PROFILE**

**Purpose**

Handles pilgrim account creation, profile management, and document
capture.

**Registration Flow**

**Step 1: Account Creation**

-   Choose registration method:

    -   Email address

    -   Mobile number

    -   Google sign-in

    -   Apple sign-in

-   Verify email/mobile with OTP

-   Set password (8+ chars, mixed case, number, special)

-   Accept terms and privacy policy

**Step 2: Profile Completion**

-   Enter personal details:

    -   Full name (as per passport)

    -   Nationality

    -   Country of residence

    -   Date of birth

    -   Preferred language (Arabic, English, others in Phase 2)

    -   Pilgrim type: Hajj, Umrah, or Both

**Step 3: Passport Information** Two methods:

**Method A: OCR (Recommended)**

-   Pilgrim photographs passport

-   System auto-extracts:

    -   Full name

    -   Passport number

    -   Nationality

    -   Date of birth

    -   Expiry date

-   Target accuracy: 99%

-   Manual override available

**Method B: Manual Entry**

-   Pilgrim types all passport details

-   Validation checks:

    -   Passport expiry minimum 6 months from travel date

    -   Format validation for passport number

**Multi-Language Support**

**Phase 1 (Launch):**

-   Arabic (RTL)

-   English (LTR)

**Phase 2:**

-   Bahasa Indonesia

-   Urdu

-   Turkish

**RTL Rendering**

-   All UI components render correctly in both LTR and RTL

-   Language toggle available in settings

-   Auto-detection based on browser/device language

**Profile Management**

-   Edit profile anytime

-   Update passport if renewed

-   Add emergency contact

-   Set communication preferences

-   Manage notification settings

-   Delete account (requires verification)

**MODULE 5: SEARCH & DISCOVERY ENGINE**

**Purpose**

Provides fast, intelligent search across accommodations, flights,
transport, and Ziyarah with real-time availability.

**Accommodation Search**

**Search Parameters:**

-   City: Makkah, Madinah, Jeddah, Riyadh

-   Check-in/check-out dates (Gregorian or Hijri)

-   Number of guests and rooms

-   Price range (slider)

-   Star rating (1-5 stars)

-   Distance to Haram

-   Haram view availability

-   Meal plan options

-   Accessibility requirements

-   Gender policy (male-only, female-only, family)

**Search Results Display:**

-   Hotel image

-   Name and star rating

-   Review count and average rating

-   Distance to Haram (walking meters + minutes)

-   **Proximity Score (1-100)** calculated as:

    -   Walking distance to Haram gate: 60% weight

    -   Shuttle stop proximity: 20% weight

    -   Wheelchair accessibility: 10% weight

    -   Nearby amenities: 10% weight

-   **Permit availability status** (real-time from Nusuk API)

-   Room types available

-   Price per night

-   Special badges:

    -   \"Haram View\" (view_of_kaaba in Makkah)

    -   \"Partial View\" (view_of_mosque in Madinah)

    -   \"Superhost\" (if qualified)

    -   \"Instant Book\"

**Filtering Options:**

-   Price range

-   Star rating

-   Distance to Haram

-   Haram view (yes/no)

-   Meal plan

-   Accessibility

-   Gender policy

-   Instant book vs Request to book

-   Cancellation policy type

**Sorting Options:**

-   Proximity Score (default)

-   Price (low to high / high to low)

-   Rating (high to low)

-   Distance to Haram (nearest first)

-   Newest listings

**Flight Search**

**Interface Options:**

1.  **Conversational Interface**: Guides user through origin →
    destination → date → passengers

2.  **Standard Form**: All fields visible at once

**Search Parameters:**

-   Origin city/airport

-   Destination city/airport

-   Departure date

-   Return date (if round-trip)

-   Passengers by type:

    -   Adults (12+)

    -   Children (4-12)

    -   Children (2-4)

    -   Infants (\<2)

    -   Elders (65+) for special assistance

-   Class: Economy, Business, First

-   Direct flights only (checkbox)

**Results Display:**

-   Airline name and logo

-   Departure/arrival times

-   Flight duration

-   Number of stops

-   Aircraft type

-   Price per person by category

-   Total price

-   Available seats

-   Baggage allowance

-   \"Bare Fare\" total (all mandatory fees included)

**Caching Strategy**

**Redis Cache Implementation:**

-   **Availability data**: 5-minute TTL

-   **Static property data**: 24-hour TTL

-   Cache invalidation on booking or price change

-   Warm cache for popular searches

**Cache Keys:**

-   Search: search:{city}:{checkin}:{checkout}:{guests}

-   Property: property:{id}:static

-   Availability: availability:{property_id}:{date_range}

**Elasticsearch Integration**

-   Real-time indexing of all searchable content

-   Full-text search on hotel names, descriptions, amenities

-   Geo-spatial search for proximity

-   Faceted search for filters

-   Auto-complete for city and hotel names

**Performance Targets**

-   Search results load: \<3 seconds on 4G

-   Cache hit rate: \>80% for popular searches

-   Elasticsearch query time: \<100ms

**MODULE 6: BOOKING MANAGEMENT**

**Purpose**

Handles the complete booking lifecycle from creation to completion with
government compliance checks.

**Booking Flow**

**Step 1: Pre-Payment Compliance Check**

Before payment is processed, system automatically checks:

1.  **Visa Status (via Maqam API)**

    -   Check if pilgrim has valid visa

    -   Check visa type matches booking type (Hajj/Umrah)

    -   Verify visa dates cover booking dates

2.  **Permit Quota Availability (via Nusuk API)**

    -   Check if permits available for selected dates

    -   Verify country quota not exceeded

    -   Check operator allocation

3.  **Health Status (via Tawakkalna API)**

    -   Verify vaccination status

    -   Check health clearance

    -   Validate COVID/health requirements

**If any check fails:**

-   Display informative error message

-   Suggest corrective actions

-   Offer alternative dates if permit unavailable

-   Provide waitlist option

**Step 2: Booking Type Selection**

**Individual Booking:**

-   Single pilgrim or small group

-   Standard room booking

**Package Booking:**

-   Flight + Hotel + Transport + Ziyarah combined

-   Single transaction

-   Bundled pricing

**Per-Person Pricing (Shared Rooms):**

-   For Triple and Quadruple rooms

-   Display \"From SAR X per person sharing\"

-   Calculate total based on occupancy

-   Split payment among group members (optional)

**Step 3: Booking Mode**

**A. Instant Book**

-   Immediate confirmation upon payment

-   No host approval required

-   Properties with real-time availability

**B. Request to Book**

-   Host must accept or decline within 24 hours

-   Booking held in \"Pending\" state

-   If not accepted in 24h, request expires

-   Pilgrim notified of expiration

-   No charge until accepted

**Step 4: Gender Policy Enforcement**

System enforces:

-   **Family Rooms**: Mixed gender allowed

-   **Male-Only Floors**: Male guests only

-   **Female-Only Floors**: Female guests only

Validation at booking:

-   Check guest gender against room policy

-   Block booking if mismatch

-   Display clear error message

**Step 5: Payment Processing** (See Module 7 for detailed payment flow)

**Step 6: Booking Confirmation**

Upon successful payment, system generates:

1.  **Unique Booking Reference** (format: MS-XXXXXX)

2.  **Email Confirmation** with:

    -   Booking details

    -   Check-in instructions

    -   Contact information

    -   Cancellation policy

    -   PDF attachment

3.  **SMS Confirmation** with booking reference and check-in date

4.  **PDF Booking Confirmation** stored in Digital Wallet

5.  **Government Permit Request** submitted to Nusuk API

**Step 7: Pre-Arrival Notification**

48 hours before check-in:

-   SMS with check-in instructions

-   Email with:

    -   Host contact info

    -   Property address and map

    -   Check-in time

    -   What to bring

    -   Local transport info

**Booking States**

  ------------------------------------------------------------------------
  **State**    **Description**         **Pilgrim Can**   **Next State**
  ------------ ----------------------- ----------------- -----------------
  Pending      Awaiting payment        Complete payment, Pending Permit or
  Payment                              Cancel            Cancelled

  Pending      Payment received,       View status,      Confirmed or
  Permit       permit being issued     Contact support   Failed

  Pending      Request to Book mode,   Cancel request    Confirmed or
  Approval     awaiting host                             Expired

  Confirmed    Fully confirmed, permit Modify, Cancel    In Progress or
               issued                                    Cancelled

  In Progress  Check-in completed      View details,     Completed
                                       Contact host      

  Completed    Check-out completed     Leave review      N/A

  Cancelled    Booking cancelled       View refund       Refunded
                                       status            

  Refunded     Cancellation processed, View receipt      N/A
               refund issued                             

  Expired      Request to Book not     Create new        N/A
               accepted in 24h         booking           

  Failed       Permit issuance failed  Get refund +      Refunded
                                       voucher           
  ------------------------------------------------------------------------

**Booking Management Features**

**View Bookings:**

-   Upcoming bookings

-   Past bookings

-   Cancelled bookings

-   Filter by status, date, city

-   Search by booking reference

**Modify Booking:**

-   Change dates (see Module 10)

-   Add services (see Module 10)

-   Upgrade room type

-   Cancel booking

**Download Documents:**

-   Booking confirmation PDF

-   Invoice

-   Permit QR code

-   Visa copy

-   Flight tickets

-   Transport vouchers

**MODULE 7: PAYMENT PROCESSING SYSTEM**

**Purpose**

Handles all payment transactions with multi-gateway support, BNPL
integration, fraud protection, and refund processing.

**Supported Payment Methods**

**Credit/Debit Cards:**

-   Visa

-   Mastercard

-   American Express

-   **3D Secure mandatory** for all card transactions

**Local Methods:**

-   MADA (Saudi domestic cards)

**Digital Wallets:**

-   Apple Pay

-   Google Pay

**Bank Transfer:**

-   Manual bank transfer with proof upload

-   24-48 hour processing time

**BNPL (Buy Now Pay Later):**

-   Tabby (4 interest-free payments)

-   Tamara (Pay in 3)

-   Klarna (global markets)

**BNPL Logic**

**How It Works:**

1.  Pilgrim selects BNPL at checkout

2.  Pilgrim pays 25% deposit immediately

3.  Platform receives 100% from BNPL provider immediately

4.  BNPL provider collects remaining 75% in instalments from pilgrim

5.  Platform risk-free (BNPL provider handles collections)

**Example:**

-   Booking total: SAR 4,000

-   Pilgrim pays at checkout: SAR 1,000 (25%)

-   Platform receives from BNPL: SAR 4,000 (100%)

-   BNPL collects from pilgrim: 3 × SAR 1,000 over next 3 months

**Multi-Currency Support**

**Supported Currencies at Launch:**

-   SAR (Saudi Riyal) - primary

-   USD (US Dollar)

-   GBP (British Pound)

-   EUR (Euro)

-   IDR (Indonesian Rupiah)

-   PKR (Pakistani Rupee)

-   TRY (Turkish Lira)

-   NGN (Nigerian Naira)

**Currency Conversion:**

-   Live exchange rates from XE.com API

-   Rates updated every 15 minutes

-   Pilgrim browses/pays in their local currency

-   Platform settles with suppliers in SAR or USD

-   Exchange rate locked at booking time

**Display:**

-   Prices shown in pilgrim\'s selected currency

-   Currency selector in header

-   Original currency shown for transparency

-   \"Estimated total in SAR: XXXX\" displayed

**Fraud Protection**

**AVS (Address Verification System):**

-   Matches billing address with card issuer

-   Flags mismatch for manual review

**Velocity Checks:**

-   Multiple booking attempts from same IP: Flagged

-   Multiple cards from same device: Flagged

-   Unusual booking patterns: Flagged

-   High-value bookings from new accounts: Flagged

**Manual Review Queue:**

-   Flagged transactions held for review

-   Trust & Safety analyst reviews within 2 hours

-   Can approve, request more info, or decline

-   Pilgrim notified of review status

**Risk Scoring:**

-   Each transaction scored 1-100

-   Score \>70: Auto-approve

-   Score 40-70: Manual review

-   Score \<40: Auto-decline with reason

**Payment Flow**

**Step 1: Payment Method Selection**

-   Display all available methods

-   Show BNPL eligibility (minimum booking amount)

-   Show currency conversion if applicable

-   Display total in selected currency

**Step 2: Payment Gateway Integration**

-   Redirect to payment processor (Stripe, PayPal, etc.)

-   Collect payment details securely

-   Process 3D Secure authentication

-   Return to platform with payment status

**Step 3: Payment Validation**

-   Verify payment received

-   Check for fraud flags

-   Update booking status

-   Initiate government permit request

**Step 4: Confirmation**

-   Generate receipt

-   Send email confirmation

-   Send SMS confirmation

-   Store receipt in Digital Wallet

-   Update pilgrim dashboard

**Refund Processing**

**Refund Formula:**

Net Refund = Total Paid − Supplier Cancellation Fee − Platform Service
Fee − Payment Gateway Reversal Fee

**Example Calculation:**

-   Total paid: SAR 4,000

-   Supplier cancellation fee (hotel): SAR 800 (20%)

-   Platform service fee: SAR 200 (5%)

-   Gateway reversal fee: SAR 40 (1%)

-   **Net refund to pilgrim: SAR 2,960**

**Before Pilgrim Confirms Cancellation:**

-   System calculates exact net refund

-   Displays breakdown showing each deduction

-   Pilgrim sees final amount they\'ll receive

-   Pilgrim must confirm to proceed

**Refund Processing Time:**

-   Credit/debit cards: 7-14 business days

-   Digital wallets: 3-5 business days

-   Bank transfer: 5-10 business days

-   BNPL: See BNPL cancellation below

**BNPL Cancellation Scenarios**

**Scenario 1: No Instalments Collected Yet**

-   Pilgrim paid 25% deposit

-   No instalments collected by BNPL provider

-   Action: BNPL releases all future payments, pilgrim gets deposit
    refund minus fees

**Scenario 2: Partial Instalments Paid**

-   Example: 1 of 3 instalments collected

-   BNPL reverses remaining 2 instalments

-   Net refund calculated on amount already paid

-   Pilgrim receives refund minus applicable fees

**Scenario 3: All Instalments Paid**

-   Pilgrim completed all payments

-   Standard refund formula applies

-   Full refund minus cancellation fees

**Cancellation Policy Storage**

-   Policies stored in structured JSON

-   Cached in Redis for fast retrieval

-   Versioned to track changes

-   Applied based on booking date

**Example JSON:**

json

{

\"policy_id\": \"flexible_v1\",

\"name\": \"Flexible\",

\"rules\": \[

{\"days_before\": 1, \"refund_percent\": 100},

{\"days_before\": 0, \"refund_percent\": 50}

\],

\"supplier_fee_percent\": 0,

\"platform_fee\": 200

}

**Security**

-   PCI-DSS compliant payment processors

-   Card data never stored on Madinah Spaces servers

-   All payment data encrypted in transit (TLS 1.3)

-   Tokenization for recurring payments

-   Payment webhook signatures verified

**MODULE 8: GOVERNMENT INTEGRATION LAYER**

**Purpose**

Integrates with 5 Saudi government platforms for visa, permit, health,
identity, and residency verification with resilient error handling.

**Integrated Government Platforms**

**1. Nusuk API (Ministry of Hajj & Umrah)**

**Functions:**

-   Package validation against Ministry regulations

-   Quota management per country/operator

-   Permit issuance linked to pilgrim PNR

-   Permit QR code generation

-   Real-time permit availability checking

**API Calls:**

-   POST /validate-package - Validate booking compliance

-   GET /quota-availability - Check country/date quota

-   POST /issue-permit - Issue Umrah permit

-   GET /permit-status/{id} - Check permit status

-   GET /qr-code/{permit_id} - Generate QR code

**Response Example:**

json

{

\"permit_id\": \"UM-2026-123456\",

\"status\": \"issued\",

\"qr_code\": \"data:image/png;base64,\...\",

\"valid_from\": \"2026-04-01\",

\"valid_until\": \"2026-04-15\",

\"pilgrim_name\": \"Ahmed Ali\",

\"nationality\": \"EGY\"

}

**2. Maqam API (E-Visa Platform)**

**Functions:**

-   E-visa application embedding within platform

-   Document upload (passport, biometric, vaccination)

-   Real-time status tracking

-   Visa approval notification

**Visa Application Workflow:**

1.  Pilgrim completes profile

2.  Upload required documents:

    -   Passport photo (bio page)

    -   Recent photograph

    -   Proof of vaccination

    -   Travel insurance proof

3.  Submit application via Maqam API

4.  Track status:

    -   Submitted

    -   Under Review

    -   Additional Documents Required

    -   Approved

    -   Issued

    -   Rejected

5.  Receive e-visa in Digital Wallet

**API Calls:**

-   POST /visa-application - Submit new application

-   PUT /visa-application/{id}/documents - Upload documents

-   GET /visa-status/{id} - Check application status

-   GET /visa/{id} - Retrieve issued e-visa

**3. Tawakkalna API (Health Platform)**

**Functions:**

-   Push approved permits to pilgrim\'s Tawakkalna account

-   Health status verification

-   Vaccination record validation

-   COVID/health requirement checks

**Integration Flow:**

1.  Permit issued by platform

2.  System calls Tawakkalna API

3.  Permit pushed to pilgrim\'s Tawakkalna account

4.  Pilgrim sees permit in Tawakkalna app

5.  QR code available for verification at checkpoints

**API Calls:**

-   POST /push-permit - Push permit to Tawakkalna

-   GET /health-status/{national_id} - Check health status

-   GET /vaccination-record/{national_id} - Verify vaccination

**4. Absher API (Digital Identity)**

**Functions:**

-   Digital identity verification for Saudi nationals

-   National ID validation

-   Biometric verification

-   Family relation confirmation

**Use Case:**

-   Saudi pilgrims book using National ID

-   System verifies via Absher

-   No passport required for verification

-   Faster booking process

**API Calls:**

-   POST /verify-identity - Verify national ID

-   GET /family-members/{national_id} - Get family for group bookings

**5. Muqeem API (Resident Services)**

**Functions:**

-   Expatriate resident visa status check

-   Iqama (residence permit) validation

-   Exit/re-entry permit verification

-   Sponsor validation

**Use Case:**

-   Expat residents in Saudi Arabia

-   Verify residency status before Umrah booking

-   Ensure Iqama not expired

-   Check exit/re-entry permit valid

**API Calls:**

-   GET /resident-status/{iqama_number} - Check residency

-   GET /exit-reentry-permit/{iqama_number} - Verify permit

**API Resilience Layer**

**Circuit Breaker Pattern:**

-   **Closed**: All API calls proceed normally

-   **Open**: After 3 consecutive failures, circuit opens

-   **Half-Open**: After 30 seconds, allow one test call

-   If test succeeds: Close circuit

-   If test fails: Reopen for another 30 seconds

**Queue-Based Retry Logic:**

-   Failed API calls queued in Redis

-   Retry every 5 minutes for up to 4 hours

-   Exponential backoff: 5min, 10min, 20min, 40min, then 30min intervals

-   After 4 hours, escalate to manual intervention

4.  Pilgrim confirms cancellation

5.  System:

    -   Changes booking status to \"Cancelled\"

    -   Notifies supplier immediately

    -   Processes refund

    -   Cancels permit via Nusuk API

    -   Sends cancellation confirmation email/SMS

    -   Removes from Digital Wallet (moves to \"Past Trips\")

**Special Handling:**

-   If BNPL: Follow BNPL cancellation logic (Module 7)

-   If group booking: Cancel all linked bookings

-   If package booking: Cancel all components or allow partial
    cancellation

**4. Download Documents**

**Available Documents:**

-   Booking confirmation (PDF)

-   Invoice / Receipt

-   Umrah permit with QR code

-   E-visa

-   Hotel voucher

-   Transport voucher

-   Ziyarah tickets

-   Complete itinerary

**Download Options:**

-   Individual document download

-   \"Download All\" button (ZIP file)

-   Email all documents to myself

-   Share via WhatsApp/email

**Waitlist Feature**

**When to Use:**

-   Hotel/property fully booked for selected dates

-   Nusuk permit quota exhausted

-   Sold-out Ziyarah tour

**How It Works:**

**Step 1: Join Waitlist**

1.  Pilgrim searches, finds property sold out

2.  \"Join Waitlist\" button displayed

3.  Pilgrim clicks, enters email/mobile for notifications

4.  System adds to queue with timestamp

5.  Confirmation: \"You\'re #12 on the waitlist for this property\"

**Step 2: Queue Management**

-   FIFO (First In, First Out) priority

-   Position updated as others cancel

-   Estimated wait time shown (if calculable)

**Step 3: Slot Opens (Cancellation Occurs)**

-   System detects room available

-   Checks waitlist queue

-   Selects next person in queue

**Step 4: Notification**

1.  SMS sent: \"Great news! A room is now available at \[Hotel Name\]
    for your dates. You have 24 hours to book.\"

2.  Push notification

3.  Email with \"Book Now\" button

**Step 5: 24-Hour Acceptance Window**

-   Pilgrim has 24 hours to complete booking

-   Countdown timer shown in app

-   Reminders at 12h, 6h, 1h remaining

-   If accepted: Standard booking flow

-   If declined or ignored: Offer goes to next person in queue

**Step 6: Automatic Removal**

-   After 24h, pilgrim removed from this waitlist

-   Position given to next person

-   Notification sent: \"This waitlist opportunity has expired\"

**Waitlist Management:**

-   Pilgrim can view all active waitlists

-   Option to leave waitlist anytime

-   Join multiple waitlists simultaneously

-   Priority maintained per waitlist

**Permit Date Updates**

**Automatic Synchronization:**

-   Any date change triggers Nusuk API update

-   New permit issued with updated dates

-   Old permit invalidated

-   Updated QR code in Digital Wallet

**Failure Handling:**

-   If Nusuk update fails: Alert pilgrim, retry queue

-   If cannot update: Offer full refund + rebook

**MODULE 11: REVIEW & RATING SYSTEM**

**Purpose**

Collects verified reviews from pilgrims post-checkout with two-stage
moderation and feeds ratings into search ranking algorithm.

**Review Eligibility**

**Strict Verification:**

-   ONLY pilgrims with completed, checked-out bookings can review

-   System verifies:

    -   Booking status = \"Completed\"

    -   Check-out date has passed

    -   Payment was successful

    -   No fraud flags on booking

**Blocked From Reviewing:**

-   Cancelled bookings

-   No-show bookings

-   Pending bookings

-   Unverified accounts

-   Users who haven\'t stayed at property

**Review Prompt Timing**

**Three Automated Prompts:**

**Prompt 1: 4 Hours After Check-Out**

-   SMS: \"How was your stay at \[Hotel Name\]? Share your experience:
    \[Link\]\"

-   Push notification

-   Email with review link

-   Rationale: Fresh experience, still remembering details

**Prompt 2: 24 Hours After Check-Out**

-   If no review submitted

-   Email only (less intrusive)

-   Subject: \"Help fellow pilgrims - Review your stay\"

**Prompt 3: 48 Hours After Check-Out**

-   Final reminder

-   SMS + Email

-   \"Last chance to review \[Hotel Name\]\"

**Review Window:**

-   Opens: 4 hours after check-out

-   Closes: 14 days after check-out

-   After 14 days: Review option disabled

**Review Form Structure**

**Part 1: Overall Star Rating (Mandatory)**

-   1 to 5 stars

-   Large star selector

-   Labels: 1=Terrible, 2=Poor, 3=Average, 4=Good, 5=Excellent

-   Cannot proceed without selecting

**Part 2: 7 Category Ratings (Mandatory)** Each category rated 1-5 stars
with single tap:

1.  **Cleanliness**

    -   Room cleanliness

    -   Bathroom condition

    -   Linens and towels

    -   Overall hygiene

2.  **Location**

    -   Distance to Haram

    -   Neighborhood safety

    -   Nearby amenities

    -   Transport access

3.  **Value for Money**

    -   Price vs. quality

    -   Would you pay this again?

    -   Worth the cost?

4.  **Check-In Experience**

    -   Ease of check-in

    -   Wait time

    -   Staff helpfulness

    -   Welcome experience

5.  **Staff & Service**

    -   Staff friendliness

    -   Responsiveness

    -   Problem resolution

    -   Communication

6.  **Accuracy**

    -   Photos match reality?

    -   Description accurate?

    -   Amenities as listed?

    -   No surprises?

7.  **Spiritual Suitability**

    -   Respectful environment?

    -   Prayer facilities adequate?

    -   Peaceful atmosphere?

    -   Suitable for pilgrimage?

**Single-Tap Rating:**

-   Tap once on any star (1-5)

-   Star fills immediately

-   Can change by tapping different star

-   Visual feedback (animation)

**Part 3: Written Review (Optional)**

-   Text area, up to 1,000 characters

-   Placeholder: \"Share your experience to help fellow pilgrims\...\"

-   Character counter shown

-   Emoji support

-   Not required, but encouraged

**Submission:**

-   \"Submit Review\" button

-   Disabled until Parts 1 and 2 complete

-   Confirmation: \"Thank you! Your review is being processed.\"

**Two-Stage Moderation**

**Stage 1: Automated Screening (Instant)**

System automatically checks for:

**Profanity Filter:**

-   Scans for offensive language in all supported languages

-   Blocks common curse words

-   Flags borderline terms for manual review

**PII (Personal Identifiable Information) Detection:**

-   Email addresses

-   Phone numbers

-   Physical addresses

-   Passport numbers

-   Full names (if not reviewer\'s own)

-   Action: Auto-redact or flag for manual review

**Spam Detection:**

-   Repeated words (e.g., \"amazing amazing amazing\")

-   All caps

-   URLs or promotional links

-   Competitor mentions

-   Gibberish text

**Result:**

-   **Clean**: Passes to Stage 2

-   **Flagged**: Sent to manual review queue

-   **Blocked**: Severe violations (hate speech, threats) - instant
    rejection with notification

**Stage 2: Manual Review (Target: 4 Hours)**

**For Flagged Reviews:**

**Trust & Safety Analyst Dashboard:**

-   Review text displayed

-   Flagged items highlighted

-   Category ratings shown

-   Reviewer profile summary

-   Property details

**Moderation Outcomes:**

**A. Publish As-Is**

-   Review is acceptable

-   No changes needed

-   Published immediately

-   Pilgrim notified: \"Your review is now live\"

**B. Publish With Edits**

-   PII redacted (e.g., \"I called the host at \[REDACTED\]\")

-   Minor profanity replaced with asterisks

-   Edited version shown to reviewer for approval

-   If approved: Published

-   If rejected by reviewer: Can resubmit

**C. Request Resubmission**

-   Review violates guidelines but fixable

-   Specific feedback given:

    -   \"Please remove competitor mentions\"

    -   \"Please provide more constructive feedback\"

    -   \"Please avoid personal attacks on staff\"

-   Pilgrim has 7 days to edit and resubmit

-   Original ratings preserved

**D. Reject**

-   Severe policy violations

-   Cannot be salvaged

-   Pilgrim notified with reason:

    -   Harassment or threats

    -   Fraudulent review (didn\'t stay)

    -   Extortion attempt

    -   Hate speech

-   Pilgrim can appeal within 7 days

**Appeal Process:**

1.  Pilgrim clicks \"Appeal Rejection\"

2.  Provides explanation (500 chars max)

3.  Compliance Officer reviews within 48h

4.  Final decision (no further appeal)

**Clean Review Publication**

**Reviews That Pass Both Stages:**

-   Published within 60 minutes of submission

-   Appears on property listing immediately

-   Pilgrim receives notification: \"Your review is live!\"

-   Host receives notification: \"New review received\"

**Review Display Locations**

**1. Search Results Card**

-   Average rating (e.g., 4.7 ★)

-   Review count (e.g., \"(234 reviews)\")

-   Hides if fewer than 3 reviews

**2. Listing Detail Page**

**Summary Section:**

-   Large overall rating (e.g., 4.7 out of 5)

-   Total review count

-   Rating distribution (5 stars: 65%, 4 stars: 20%, etc.)

-   Breakdown of 7 categories with bar charts

**Recent Reviews Section:**

-   5 most recent reviews shown

-   Each displays:

    -   Reviewer first name + country flag

    -   Overall star rating

    -   Date of stay

    -   Written review (first 200 chars, expandable)

    -   7 category ratings (if user expands)

-   \"Show all reviews\" button

**Filter Options:**

-   Sort by: Most recent, Highest rated, Lowest rated

-   Filter by rating: 5 stars only, 4+, 3+, etc.

-   Filter by category: Show only reviews mentioning \"cleanliness\"

**3. Post-Booking Confirmation Screen**

-   After booking confirmed

-   \"Recent guests said:\" section

-   2-3 top reviews shown

-   Builds confidence in booking decision

**Host Interaction With Reviews**

**What Hosts CAN Do:**

-   Reply to reviews (public response)

-   Reply within 14 days of review

-   One reply per review

-   Cannot edit reply after posting

**What Hosts CANNOT Do:**

-   Delete or hide negative reviews

-   Edit reviews

-   Report reviews for being \"unfair\"

-   Retaliate against guests

**Dispute Process:**

-   If host believes review is fraudulent or violates policy

-   Submit dispute via Resolution Centre

-   Trust & Safety investigates

-   Decision final

**Impact on Search Ranking**

**Ranking Algorithm Weights:**

Total weighting from reviews: **65%** of search ranking

Breakdown:

-   **Overall Average Rating: 35%**

    -   5.0 stars = maximum score

    -   4.5 stars = 90% score

    -   4.0 stars = 70% score

    -   3.5 stars = 40% score

    -   Below 3.5 = penalty

-   **Review Count: 15%**

    -   More reviews = higher trust

    -   Logarithmic scale (100 reviews ≠ 10x better than 10)

    -   Caps at 500 reviews for scoring

-   **Accuracy Category Score: 15%**

    -   Most important for search relevance

    -   If listing photos don\'t match reality

    -   If amenities missing

    -   Heavy penalty if Accuracy \<4.0

**Other 35% of ranking:**

-   Proximity Score (20%)

-   Booking conversion rate (10%)

-   Host response rate (5%)

**Performance Thresholds**

**Properties Below 3.5 Stars (Minimum 10 Reviews):**

-   Automatically flagged for Supplier Performance team

-   Host receives warning:

    -   \"Your average rating is below our quality threshold\"

    -   \"Please review guest feedback and make improvements\"

    -   \"If rating doesn\'t improve in 60 days, listing may be
        suspended\"

**Performance Review:**

-   Supplier Performance team investigates

-   Reviews recent negative feedback

-   Contacts host for action plan

-   Monitors for 60 days

-   If no improvement: Listing suspended

**Properties Below 3.0 Stars:**

-   Immediate suspension from search results

-   Not visible to new pilgrims

-   Existing bookings honored

-   Host must:

    -   Submit improvement plan

    -   Address all complaints

    -   Re-inspection may be required

-   Re-listed only after 4.0+ average maintained for 30 days

**Superhost Programme**

**Badge Criteria (All Must Be Met):**

**1. Rating: 4.8+ Average**

-   Calculated from last 12 months

-   All 7 categories must average 4.5+

-   Minimum 10 reviews required

**2. Completed Stays: 10+ in Last 12 Months**

-   Successful check-ins and check-outs

-   No cancellations counted

**3. Response Rate: 90%+**

-   Respond to messages within 24 hours

-   Applies to inquiries and booking requests

**4. Zero Host-Initiated Cancellations**

-   Host cannot cancel confirmed bookings

-   Even one cancellation = disqualified

-   Exceptions: Force majeure with proof

**Rolling 12-Month Window:**

-   Recalculated monthly

-   Can lose badge if criteria no longer met

-   Notification sent 30 days before potential loss

**Superhost Benefits:**

**A. Search Ranking Boost: +10%**

-   Applied on top of base ranking score

-   Significant visibility increase

-   Example: Ranked #8 → becomes #5

**B. Badge Display:**

-   Gold \"Superhost\" badge on listing card

-   Badge in search results

-   Badge on listing detail page

-   Mentioned in booking confirmation

**C. Dedicated Support:**

-   Priority customer service

-   Direct Superhost support line

-   Faster payout processing

**D. Marketing:**

-   Featured in \"Superhosts Near You\" section

-   Email campaigns highlighting Superhosts

-   Social media features

**Loss of Badge:**

-   If criteria not met in any month

-   Badge removed immediately

-   Host notified via email and dashboard

-   Can re-qualify by meeting criteria again

**MODULE 12: INDIVIDUAL HOST PORTAL**

**Purpose**

Enables individual property owners to list, manage, and monetize their
accommodations on the platform (Airbnb-like model).

**Host Onboarding**

**Step 1: Account Creation**

-   Visit hosts.madinahspaces.com or download Host mobile app

-   Sign up with email + password

-   Verify email with OTP

-   Set account password (8+ chars, mixed case, number, special)

-   Enable MFA (mandatory for hosts)

**Step 2: Identity Verification (Mandatory)**

**Required Documents:**

-   **National ID or Passport**

-   **Selfie for Biometric Match**

**Verification Process:**

1.  Host uploads ID document (front and back)

2.  Host takes selfie within app (liveness detection)

3.  System performs:

    -   OCR extraction from ID

    -   Face matching (selfie vs. ID photo)

    -   Liveness check (ensures not a photo of photo)

    -   Database check against sanctions lists

4.  Verification status:

    -   **Automated Pass**: If all checks pass (80% of cases)

    -   **Manual Review**: If any check uncertain (reviewed within 24h)

    -   **Failed**: Clear reason provided, can resubmit

**Verification Results:**

-   **Passed**: Proceeds to Step 3

-   **Failed**: Specific reason given (e.g., \"Selfie doesn\'t match ID
    photo\"), can retry

-   **Under Review**: \"We\'re reviewing your verification. You\'ll hear
    from us within 24 hours.\"

**Step 3: Property Ownership Proof**

**Required Documents:** One of the following:

-   **Title Deed** (for property owners)

-   **Lease Agreement** (for renters with subletting rights)

-   **Management Agreement** (for property managers)

**Upload Requirements:**

-   Clear, readable scan or photo

-   Full document visible

-   Dated within last 12 months (for leases)

-   Property address must match listing address

**Verification:**

-   OCR extracts property address

-   Cross-checked with national property registry (where available)

-   Manual review if unclear

-   Status: Under Review → Verified → Rejected (with reason)

**Step 4: Listing Creation**

**Required Information:**

**A. Basic Details:**

-   Property type: Apartment, Villa, Hotel Room, Shared Room

-   Property name/title

-   Full address with map pin

-   City and neighborhood

-   Number of bedrooms

-   Number of bathrooms

-   Maximum guests

-   Total square meters

**B. Amenities (Checkboxes):**

-   WiFi

-   Air conditioning

-   Kitchen

-   Washing machine

-   Parking

-   Elevator

-   Prayer room

-   Wheelchair accessible

-   Separate entrance

-   Backup generator

-   Security/CCTV

**C. Room Details:**

-   Bed configuration (1 King, 2 Twins, etc.)

-   Private or shared bathroom

-   Haram view (yes/no)

-   Floor number

**D. Photos (Minimum 5 Required):**

-   Exterior

-   Living room

-   Bedroom(s)

-   Bathroom

-   Kitchen (if applicable)

-   View from window

-   Special features

**Photo Requirements:**

-   High resolution (min 1920x1080)

-   Well-lit

-   No watermarks

-   No people in photos

-   Accurately represent property

**E. Description:**

-   Property description (500-2000 chars)

-   Neighborhood description

-   House rules

-   Check-in/check-out instructions

-   What makes property special

**F. Pricing:**

-   Nightly rate (in SAR)

-   Cleaning fee (one-time)

-   Weekend pricing (optional, higher rate for Thu-Fri)

-   Seasonal pricing:

    -   Ramadan rates

    -   Hajj season rates

    -   Eid rates

-   Minimum stay duration (1-30 nights)

-   Maximum stay duration (optional)

**G. Availability Calendar:**

-   Mark available dates (default: all available)

-   Block out dates when not available

-   Set recurring blocks (e.g., every weekend blocked)

**H. Cancellation Policy:** Choose one:

**Flexible:**

-   Full refund if cancelled 24 hours before check-in

-   After that: No refund

**Moderate:**

-   Full refund if cancelled 5 days before check-in

-   Within 5 days: 50% refund

**Strict:**

-   Full refund if cancelled 7+ days before check-in

-   Within 7 days: No refund

-   Host keeps platform service fee

**I. Booking Mode:**

-   **Instant Book**: Automatically confirmed on payment

-   **Request to Book**: Host approves each booking (24h to respond)

**Step 5: Automated Policy Screening**

Before listing goes live, automated checks:

-   **Prohibited Items Check**: No weapons, alcohol, unlicensed activity
    mentioned

-   **Photo Analysis**: AI scans for inappropriate content, duplicate
    photos

-   **Price Anomaly**: Flags if price unreasonably low/high for area

-   **Compliance**: Checks against Saudi rental regulations

**Outcomes:**

-   **Clean**: Listing goes live immediately

-   **Flagged**: Held for manual moderation (reviewed within 4 hours)

-   **Blocked**: Critical policy violation (host notified, can appeal)

**Step 6: Manual Moderation (For Flagged Listings)**

**Trust & Safety Analyst Reviews:**

-   All photos

-   Description for accuracy

-   Pricing reasonableness

-   Ownership documents

-   Host verification status

**Decisions:**

-   **Approve**: Listing goes live

-   **Request Changes**: Specific changes needed (e.g., \"Add more
    interior photos\")

-   **Reject**: Policy violation (reason given, can resubmit after
    corrections)

**Step 7: Listing Goes Live**

-   Host receives email: \"Your listing is now live!\"

-   Visible in search results

-   Host can share direct link

-   Appears on host dashboard

**Host Dashboard**

**Dashboard Sections:**

**1. Overview**

-   Upcoming check-ins (next 7 days)

-   Upcoming check-outs

-   Total earnings this month

-   Total earnings lifetime

-   Average rating

-   Review count

-   Response rate

**2. Listing Manager**

-   View all listings

-   Edit listing details

-   Update photos

-   Adjust pricing

-   Manage availability

-   Pause/unpause listing

-   Duplicate listing (for multiple similar properties)

**3. Booking Inbox**

-   New booking requests (if Request to Book)

-   Confirmed bookings

-   Check-ins today

-   Check-outs today

-   Past bookings

-   Cancelled bookings

**Booking Card Shows:**

-   Guest name

-   Check-in/check-out dates

-   Number of guests

-   Total payout amount

-   Booking status

-   Message guest button

-   Accept/Decline buttons (if Request to Book)

**4. Calendar**

-   Month view of all bookings

-   Color-coded:

    -   Green: Booked

    -   Orange: Check-in today

    -   Blue: Check-out today

    -   Gray: Blocked by host

    -   White: Available

-   Click date to block or adjust price

-   Sync with external calendar (iCal import)

**5. In-App Guest Messaging**

-   Real-time chat with guests

-   Pre-check-in: Confirm arrival time

-   During stay: Answer questions

-   Post-checkout: Thank guests

-   Automated templates:

    -   \"Welcome! Check-in is at 3 PM\"

    -   \"Enjoy your stay!\"

    -   \"Thank you for staying with us\"

-   Read receipts

-   Push notifications for new messages

**6. Payout History**

-   All payouts received

-   Pending payouts

-   Filter by date, listing

-   Download statements (PDF/CSV)

-   Tax information (yearly summary)

**Payout Details:**

-   Booking reference

-   Guest name

-   Check-in date

-   Payout amount

-   Platform commission

-   Net payout

-   Payment method

-   Status (Processing, Paid)

**7. Resolution Centre**

-   File damage claims

-   Report guest violations

-   Dispute cancellations

-   Request compensation

**Damage Claim Process:**

1.  Host uploads photos of damage

2.  Describe damage (text + photos)

3.  Request compensation amount

4.  Submit within 72 hours of check-out

5.  Guest notified, can dispute

6.  Madinah Spaces mediates if disputed

**8. Performance Dashboard**

-   Earnings chart (last 12 months)

-   Occupancy rate

-   Average nightly rate

-   Total nights booked

-   Booking lead time (how far in advance guests book)

-   Cancellation rate

-   Response time to messages

-   Superhost status tracker

**Superhost Progress:**

-   Shows current status vs. requirements

-   \"You\'re 80% of the way to Superhost! Just need 2 more completed
    stays.\"

**Host Payout System**

**Payout Trigger:**

-   Payout initiated 24 hours after guest check-in

-   Rationale: Ensures guest actually checked in, reduces fraud

**Payout Calculation:**

Guest Paid: SAR 1,500 (5 nights × SAR 300)

\- Platform Commission (15%): SAR 225

\- Payment Processing (2%): SAR 30

= Host Payout: SAR 1,245

**Payout Methods:**

**1. Bank Transfer (IBAN) - Recommended**

-   Add IBAN in payout settings

-   Verify with micro-deposit (host confirms amount)

-   Processing time: 3-5 business days

-   No fees

**2. PayPal**

-   Link PayPal account

-   Processing time: 1-2 business days

-   PayPal may charge withdrawal fee

**Payout Threshold:**

-   Minimum: SAR 100

-   If payout \<SAR 100: Held until threshold reached

-   Exception: Monthly auto-payout of any amount on 1st of month

**Payout Schedule:**

-   Individual payouts: 24h after each check-in

-   Monthly bulk payout: All pending \<SAR 100 payouts on 1st

**Payout Notifications:**

-   Email when payout initiated

-   Email when payout completed

-   SMS for payouts \>SAR 1,000

**Tax Reporting:**

-   Annual summary in January

-   Shows total earnings for tax filing

-   Host responsible for own tax compliance

**Host Tools & Features**

**Smart Pricing (Future Feature):**

-   AI recommends optimal nightly rate

-   Based on:

    -   Demand for dates

    -   Competitor pricing

    -   Property features

    -   Seasonality

-   Host can accept or ignore

**Multi-Calendar Sync:**

-   Import iCal from Airbnb, Booking.com

-   Prevent double-bookings

-   Auto-block dates booked elsewhere

**Automated Messages:**

-   Set up triggers:

    -   48h before check-in: Send check-in instructions

    -   On check-in day: \"Welcome! Here\'s the WiFi password: XXX\"

    -   1 hour before check-out: \"Check-out is at 11 AM\"

-   Pre-written templates

-   Personalization variables (guest name, dates)

**Quick Replies:**

-   Save common answers

-   Shortcut: Type \"/\" to see saved replies

-   Examples: \"/wifi\" auto-fills WiFi password

**Co-Host Management:**

-   Add co-hosts (cleaners, property managers)

-   Grant permissions:

    -   View bookings

    -   Message guests

    -   Accept bookings

    -   Access calendar

-   Cannot access payouts or financials

**MODULE 13: SUPPLIER MANAGEMENT (HOTELS/TRANSPORT)**

**Purpose**

Manages hotel chains, transport companies, and tour operators as
suppliers with performance tracking.

**Supplier Onboarding**

**Required Documents:**

-   Commercial Registration (CR)

-   Tourism operating license

-   Tax registration

-   Insurance certificates

-   Bank details for settlements

**Onboarding Flow:**

1.  Supplier submits application

2.  B2B Partnerships Manager reviews

3.  Contract negotiated (commission rates, terms)

4.  Supplier account created in system

5.  API credentials provided (if technical integration)

6.  Properties/vehicles added to inventory

7.  Go live

**Integration Types:**

**A. API Integration (Hotels/Large Suppliers):**

-   Direct connection to supplier\'s property management system

-   Real-time availability and pricing

-   Automated booking confirmations

-   Two-way sync

**B. Manual Management (Small Suppliers):**

-   Supplier logs into portal

-   Manually updates availability and prices

-   Receives booking notifications

-   Manual confirmation required

**Supplier Performance Tracking**

**Metrics Monitored:**

**1. API Response Times**

-   Target: \<500ms for availability checks

-   Alert if \>1 second consistently

-   Escalate if \>2 seconds

**2. Confirmation Rate**

-   \% of bookings successfully confirmed

-   Target: \>95%

-   If \<90%: Warning to supplier

**3. Cancellation Rate**

-   \% of supplier-initiated cancellations

-   Target: \<5%

-   **If \>15%: Automatic actions triggered**

**4. Overbooking Incidents**

-   When supplier accepts booking but room unavailable at check-in

-   Zero tolerance policy

-   Single incident: Warning

-   Second incident: Suspension from platform

**Cancellation Rate Penalty System**

**If Supplier Cancellation Rate Exceeds 15%:**

**Automatic Actions:**

1.  **Search Ranking Lowered by 20%**

    -   Property drops in search results

    -   Less visibility to pilgrims

2.  **Warning Badge Displayed**

    -   \"Higher-than-average cancellation rate\" shown on listing

    -   Yellow warning icon

    -   Explained in tooltip

3.  **Email to Supplier:**

Subject: Performance Warning - High Cancellation Rate

Your property \[Name\] has a cancellation rate of 18%, above our 15%

threshold.

This may indicate overbooking or availability management issues.

Actions taken:

\- Search ranking reduced

\- Warning displayed to guests

Please review your booking process and inventory management.

If rate doesn\'t improve in 30 days, further penalties may apply.

4.  **30-Day Review Period:**

    -   Supplier has 30 days to improve

    -   If rate drops below 10%: Penalties removed

    -   If rate stays \>15%: Escalates to suspension

**If \>25% Cancellation Rate:**

-   Immediate suspension from search

-   Existing bookings honored

-   New bookings blocked

-   Manual review by B2B Partnerships Manager

**Meal Plan Integration**

**Supported Meal Plans:**

**1. Half-Board (BB + Dinner):**

-   Breakfast included

-   Dinner included

-   Lunch not included

-   Common for Umrah packages

**2. Full-Board (3 Meals):**

-   Breakfast, lunch, dinner included

-   Premium pricing

**3. Ramadan Suhur/Iftar:**

-   Special Ramadan pricing

-   Pre-dawn meal (Suhur)

-   Sunset meal (Iftar)

-   Culturally appropriate timing

**4. Special Dietary Requirements:** Via hotel catering API integration:

-   **Diabetic meals**: Low sugar, controlled portions

-   **Renal diet**: Low sodium, controlled protein

-   **Gluten-free**: Celiac-safe options

-   **Vegetarian/Vegan**: Plant-based only

-   **Halal certified**: Certified suppliers only

**How It Works:**

1.  Pilgrim selects meal plan at booking

2.  Special dietary needs entered in preferences

3.  System calls hotel\'s catering API

4.  Dietary requirement passed to hotel kitchen

5.  Confirmed in booking voucher

6.  Hotel prepares special meals

7.  Served with room number identification

**Pricing:**

-   Meal plans have per-person per-day pricing

-   Added to room rate

-   Shown separately in price breakdown

**MODULE 14: INVENTORY MANAGEMENT**

**Purpose**

Manages real-time availability, pricing, and allocation across all
inventory types (hotels, flights, transport, Ziyarah).

**Hotel Inventory**

**Inventory Structure:**

Hotel

└─ Room Types

└─ Availability Calendar

└─ Daily Rate

**Example:**

Madinah Hilton

├─ Standard Room (30 units)

│ ├─ Jan 10: 5 available, SAR 400/night

│ ├─ Jan 11: 3 available, SAR 450/night

│ └─ Jan 12: 0 available (sold out)

├─ Deluxe Room (20 units)

│ └─ \...

└─ Suite (10 units)

└─ \...

**Real-Time Updates:**

-   When booking made: Availability -1 immediately

-   When booking cancelled: Availability +1 immediately

-   Synced across all user sessions via WebSocket

-   Cache invalidated on change

**Overbooking Protection:**

-   Double-booking prevention via database locks

-   If 2 users book last room simultaneously:

    -   First transaction wins

    -   Second transaction shown \"Just sold out, try another date\"

**Dynamic Pricing (Optional Feature):**

-   Supplier can enable auto-pricing

-   Price increases as availability decreases

-   Algorithm:

    -   50% available: Base price

    -   20-50% available: +10% price

    -   \<20% available: +20% price

    -   Last 3 rooms: +30% price

**Flight Inventory**

**Integration with GDS:**

-   Real-time seat availability from airlines

-   Seat map display

-   Price fluctuations tracked

-   Availability updated every 5 minutes

**Booking Hold:**

-   When pilgrim selects flight, hold seat for 15 minutes

-   \"Complete payment within 15:00\" countdown timer

-   If not paid: Seat released, booking cancelled

-   Prevents inventory locking

**Confirmed Booking:**

-   On payment, PNR generated via GDS

-   Seat locked permanently

-   E-ticket issued

-   Cannot be double-booked

**Transport Inventory**

**Vehicle Availability:**

Fleet

├─ Standard Sedans (50 vehicles)

├─ Luxury Sedans (20 vehicles)

├─ SUVs (30 vehicles)

└─ Vans (15 vehicles)

Per Vehicle:

└─ Daily Booking Calendar

├─ Jan 10: Available

├─ Jan 11: Booked (Booking MS-12345)

└─ Jan 12: Maintenance

**Allocation Logic:**

-   Assign specific vehicle on booking

-   Backup vehicle identified (same category)

-   If vehicle unavailable (breakdown): Auto-reassign to backup

-   Pilgrim notified of vehicle change (with apology)

**Ziyarah Tour Inventory**

**Tour Instance Structure:**

Makkah Historical Tour

├─ Jan 10, 9:00 AM (40 seats)

│ ├─ Booked: 32

│ ├─ Available: 8

│ └─ Waitlist: 5

├─ Jan 10, 2:00 PM (40 seats)

│ └─ \...

└─ Jan 11, 9:00 AM (40 seats)

└─ \...

**Capacity Management:**

-   Maximum capacity per tour

-   When capacity reached: Show waitlist option

-   Guide allocation: 1 guide per 20 pilgrims

-   If \>40 pilgrims: Split into 2 groups with 2 guides

**Inventory Synchronization**

**Multi-Channel Sync:**

-   Platform inventory

-   Supplier\'s own website inventory

-   Third-party OTA inventory (Booking.com, Agoda)

**How It Works:**

1.  Supplier connects all channels

2.  Bookings from any channel update central inventory

3.  Central inventory pushes updates to all channels

4.  Prevents overbooking across channels

**Sync Frequency:**

-   Real-time for platform bookings (instant)

-   Every 5 minutes for external channels (API polling)

**MODULE 15: FLIGHT BOOKING SYSTEM**

**Purpose**

Provides comprehensive flight booking with three integration tiers: GDS
for legacy carriers, direct APIs for LCCs, and manifest upload for
charter flights.

**Three Integration Tiers**

**Tier 1: Legacy Carriers via GDS**

**Supported GDS:**

-   Amadeus

-   Sabre

-   Travelport

**Covered Airlines:**

-   Saudia

-   Emirates

-   Qatar Airways

-   Etihad

-   Turkish Airlines

-   All major international carriers

**Features:**

-   Real-time seat availability

-   Seat map display (visual seat selection)

-   Meal preference selection

-   Special assistance requests (wheelchair, oxygen, etc.)

-   Through-ticketing for multi-stop journeys (single PNR)

-   Fare family display:

    -   Basic: Bare minimum, no changes

    -   Standard: 1 free checked bag, changeable with fee

    -   Flex: 2 free bags, free changes, lounge access

**Booking Flow:**

1.  Search via GDS API

2.  Display results with fare families

3.  Pilgrim selects flight

4.  Show seat map, allow seat selection

5.  Meal preference (vegetarian, diabetic, etc.)

6.  Special requests

7.  Generate PNR via GDS

8.  Payment

9.  Ticketing via GDS

10. E-ticket delivered

**Tier 2: Low-Cost Carriers (LCC) via Direct API**

**Why Separate:**

-   LCCs not in GDS or charge high fees

-   Direct API cheaper for platform and pilgrim

-   Better control over ancillary revenue

**Priority LCC Integrations at Launch:**

-   **Flyadeal (Saudi Arabia)**

-   **Flynas (Saudi Arabia)**

**Phase 2:**

-   AirAsia (Southeast Asia market)

-   IndiGo (India market)

**Features:**

-   Direct REST/JSON API integration

-   Real-time availability

-   **Ancillary revenue capture at booking:**

    -   Baggage (check-in bags, extra weight)

    -   Seat selection (standard, extra legroom, front rows)

    -   Meals (buy onboard vs. pre-purchase)

    -   Priority boarding

    -   Travel insurance

**\"Bare Fare\" Total Display:**

-   LCCs advertise low base fare

-   Many mandatory fees added at checkout

-   Pilgrim frustrated by \"hidden fees\"

**Solution:**

-   Platform calculates \"Bare Fare Total\" upfront

-   Includes all mandatory fees:

    -   Airport taxes

    -   Fuel surcharge

    -   Payment processing fee

    -   Mandatory seat assignment (if LCC requires)

-   Display: \"Total SAR 650 (includes all mandatory fees)\"

-   Ancillaries shown separately as optional add-ons

**Example:**

Flyadeal: Jeddah → Makkah

Base Fare: SAR 199

\+ Airport Tax: SAR 50

\+ Fuel Surcharge: SAR 30

\+ Payment Fee: SAR 15

= Bare Fare Total: SAR 294 ← Shown Upfront

Optional Add-Ons:

\+ Check-in Bag (23kg): SAR 100

\+ Seat Selection: SAR 50

\+ Meal: SAR 40

Grand Total: SAR 484 (if all add-ons selected)

**Booking Flow:**

1.  Search via LCC API

2.  Display results with Bare Fare Total

3.  Pilgrim selects flight

4.  Show optional ancillaries (baggage, meals, seats)

5.  Pilgrim customizes

6.  Real-time price updates as options selected

7.  Payment

8.  Booking confirmation via LCC API

9.  E-ticket and ancillary confirmations

**Tier 3: Charter Flights via B2B Manifest Upload**

**Use Case:**

-   Travel agents charter entire flights

-   Sell seats to pilgrims

-   Need platform to manage allocation

**B2B Charter Desk (Agent Portal Feature):**

**Step 1: Upload Manifest**

-   Agent logs into agent portal

-   Navigates to \"Charter Flights\"

-   Clicks \"Upload Manifest\"

-   Uploads Excel/CSV file

**Required Columns:**

-   Flight number

-   Airline

-   Departure airport

-   Arrival airport

-   Departure date & time

-   Total seats

-   Seat inventory by type (Economy, Business)

**Example Excel:**

Flight \| Airline \| From \| To \| Date \| Time \| Seats

CH001 \| Saudia \| JFK \| JED \| 2026-01-15 \| 14:00 \| 300

**Step 2: Convert to Bookable Inventory**

-   System parses manifest

-   Creates flight inventory entry

-   Agent sets pricing per seat

-   Agent defines:

    -   Who can book (specific agent clients, all pilgrims, etc.)

    -   Commission structure

    -   Seat hold time

**Step 3: Seat Allocation**

-   Agent can:

    -   Pre-allocate seats to specific groups

    -   Reserve seats for VIP clients

    -   Block seats for operational use

-   Remaining seats available for public booking

**Step 4: Booking Management**

-   Bookings appear in agent dashboard

-   Seat assignments made

-   Manifest updated in real-time

-   Final manifest exported for airline

**Step 5: Check-In**

-   Agent or pilgrim can check in online

-   Boarding pass generated

-   QR code for airport scanning

**MODULE 16: TRANSPORTATION MANAGEMENT**

**Purpose**

Intelligent vehicle selection, transport booking across multiple use
cases, and fleet management.

**Intelligent Vehicle Suggestion Algorithm**

**Inputs:**

-   Number of passengers

-   Amount of luggage

-   Pilgrim profile (age, mobility)

-   Travel preferences (comfort level)

-   Budget

**Logic:**

**Scenario 1: Family of 4+ with Luggage**

-   Recommendation: **SUV or 7-seater van**

-   Rationale:

    -   Need luggage space for 4+ people

    -   Standard sedan too cramped

    -   Family comfort important

**Scenario 2: Elderly Pilgrim with Mobility Aid**

-   Recommendation: **Accessible vehicle with ramp/lift**

-   Rationale:

    -   Wheelchair or walker requires ramp

    -   Lower step height for entry

    -   Extra space for mobility device

**Scenario 3: VIP Traveler**

-   Recommendation: **Luxury sedan with chauffeur**

-   Rationale:

    -   Premium experience expected

    -   Professional chauffeur service

    -   High comfort level

**Scenario 4: Solo Pilgrim, Budget-Conscious**

-   Recommendation: **Standard sedan**

-   Rationale:

    -   Most economical option

    -   Sufficient for one person + luggage

    -   Meets basic need

**Scenario 5: Group of 8**

-   Recommendation: **12-seater minibus**

-   Rationale:

    -   Cannot fit in standard vehicles

    -   More economical than 2 separate vehicles

    -   Group stays together

**Display to User:**

Based on your group (5 people, 4 suitcases), we recommend:

\[Recommended\] 7-Seater Van - SAR 300

✓ Fits 5 passengers + luggage comfortably

✓ Air-conditioned

✓ Professional driver

Other Options:

\[ \] Standard SUV - SAR 250 (Tight fit with luggage)

\[ \] Luxury SUV - SAR 450 (More comfortable)

**Transport Options**

**1. Airport Transfers**

**Arrival Transfer:**

-   Airport → Hotel

-   Meet & greet at arrivals (optional, premium)

-   Driver holds sign with pilgrim name

-   Luggage assistance

-   Direct to hotel

**Departure Transfer:**

-   Hotel → Airport

-   Pickup at specified time

-   Allow 3-4 hours before flight for international

-   Luggage assistance

**Pricing:**

-   Fixed rate per route

-   Based on vehicle type

-   No surge pricing

**2. Inter-City Transfers**

**Routes:**

-   Makkah ↔ Madinah (450 km, \~4.5 hours)

-   Makkah ↔ Jeddah (80 km, \~1 hour)

-   Madinah ↔ Jeddah (420 km, \~4 hours)

**Options:**

-   Private car (pilgrim\'s own schedule)

-   Shared shuttle (fixed schedule, cheaper)

-   Luxury transport (premium vehicles)

**Pricing:**

-   Per person for shared shuttle

-   Per vehicle for private

-   Distance-based

**3. Mina/Arafat/Muzdalifah Shuttle (Hajj Season)**

**Special Hajj Transport:**

-   During Hajj days only (8-13 Dhul Hijjah)

-   Dedicated shuttles to ritual sites

-   High-frequency departures (every 15 min)

-   Managed crowd control

**Routes:**

-   Hotel → Mina (Tents)

-   Mina → Arafat (Day of Arafat)

-   Arafat → Muzdalifah (after sunset)

-   Muzdalifah → Mina (Fajr next day)

-   Mina → Jamarat (stoning days)

-   Mina → Hotel (completion)

**Tent Location Integration:**

-   Pilgrim\'s tent number registered in booking

-   Driver knows exact tent location

-   Drop-off at correct tent entrance

-   Pickup from same location

**Ministry Coordination:**

-   Coordinated with Ministry of Hajj transport plan

-   Licensed shuttle operators only

-   Real-time traffic updates

-   Alternative routes if congestion

**4. Private Car Hire**

**Hourly or Daily Rental:**

-   4 hours minimum

-   8-hour day rate

-   12-hour extended day rate

-   Full day with driver

**Use Cases:**

-   Flexible sightseeing

-   Shopping trips

-   Medical appointments

-   Personal errands

**Pricing:**

-   Per hour rate

-   Fuel included

-   Driver included

-   Waiting time free up to 30 min

**5. Ziyarah Transport (Covered in Module 17)**

**Fleet Management**

**Vehicle Tracking:**

-   GPS tracking on all vehicles

-   Real-time location visible to pilgrim

-   ETA displayed

-   Driver contact details shared 2h before pickup

**Driver Management:**

-   Driver profiles with photo

-   Ratings and reviews

-   Background checks mandatory

-   Language capabilities (Arabic, English, Urdu, etc.)

**Vehicle Assignment:**

-   Automated assignment based on:

    -   Vehicle availability

    -   Driver location (nearest driver)

    -   Vehicle type requested

    -   Driver rating (higher-rated preferred)

**Quality Control:**

-   Random vehicle inspections

-   Cleanliness checks

-   Maintenance schedules enforced

-   Driver uniform standards

**MODULE 17: ZIYARAH & SPIRITUAL CONTENT**

**Purpose**

Provides curated tours of Islamic historical sites, Hajj/Umrah ritual
guidance, GPS navigation, and spiritual content.

**Ziyarah Product Catalogue**

**Category 1: Makkah Region Tours**

**Classic Makkah Tour:**

-   Jabal al-Nour (Cave of Hira - first revelation)

-   Jabal Thawr (Cave where Prophet hid during migration)

-   Masjid Aisha (Tan\'eem - Miqat for Makkah residents)

-   Jannat al-Mu\'alla (historic cemetery, companions buried)

-   Birth place of Prophet Muhammad (now library)

-   Duration: 6-8 hours

-   Includes: Guide, transport, bottled water

-   Price: SAR 200-400 per person (varies by group size)

**Hajj Sites Tour:**

-   Mina (tent city)

-   Arafat (plains of Arafat, Jabal Rahmah)

-   Muzdalifah (open-air site)

-   Jamarat (stoning pillars)

-   Duration: Full day

-   Includes: Guide, transport, lunch

-   Price: SAR 300-500

**Extended Makkah Region:**

-   Taif (city of roses, historical sites)

-   Jeddah Historical District (Al-Balad, old Jeddah)

-   Duration: 2 days / 1 night

-   Includes: Transport, hotel, guide, meals

-   Price: SAR 1,200-2,000

**Category 2: Madinah Region Tours**

**Classic Madinah Tour:**

-   Masjid Quba (first mosque in Islam)

-   Masjid Qiblatain (two Qiblas mosque)

-   Uhud Mountain & Martyrs Cemetery (Battle of Uhud site)

-   Seven Mosques (Battle of Trench)

-   Date farms and market

-   Bir Uthman (Rumah Well)

-   Duration: 6-8 hours

-   Includes: Guide, transport, dates tasting

-   Price: SAR 200-400

**Scholarly Madinah Tour:**

-   Islamic University of Madinah

-   King Fahd Complex (Quran printing)

-   Museums (Madinah Museum, Dar Al Madinah)

-   Duration: 4-6 hours

-   Includes: Guide, entrance fees

-   Price: SAR 150-300

**Category 3: Extended Post-Pilgrimage Destinations**

**AlUla:**

-   Hegra (Madain Salih - UNESCO World Heritage)

-   Elephant Rock

-   Old Town AlUla

-   Duration: 2-3 days

-   Includes: Flights/transport, hotel, guide, meals

-   Price: SAR 2,500-4,500

**Multi-City Historical Tour:**

-   Makkah → Madinah → Jeddah → AlUla → Taif

-   Duration: 7-10 days

-   Full package with all transport, hotels, guides

-   Price: SAR 8,000-15,000

**Intelligent Suggestion Engine**

**Recommendation Logic:**

**Input 1: Pilgrim\'s Free Days**

-   If staying 7 days: Suggest day tours

-   If staying 14+ days: Suggest extended tours

-   If post-Hajj: Suggest multi-day relaxation tours

**Input 2: Hotel Proximity to Tour Departure**

-   If hotel near tour meeting point: Highlight convenient tours

-   If hotel far: Show tours with hotel pickup option

**Input 3: Pilgrim Profile**

**First-Time Pilgrim:**

-   Recommend educational tours

-   Focus on historical significance

-   More detailed explanations

-   Suggested: Classic Makkah Tour + Classic Madinah Tour

**Repeat Pilgrim:**

-   Recommend lesser-known sites

-   Extended tours beyond Makkah/Madinah

-   AlUla, Taif, scholarly tours

-   Suggested: Extended Makkah Region, AlUla

**Age Group:**

-   **Elderly:** Shorter tours (4-6 hours), less walking, accessible
    sites

-   **Families with kids:** Interactive tours, shorter duration,
    child-friendly

-   **Young adults:** Full-day tours, more physically demanding sites

**Display Example:**

Recommended for You:

Based on your 10-day stay and interest in history:

🌟 Classic Makkah Tour + Classic Madinah Tour

Perfect for first-time pilgrims

SAR 700 (bundle discount)

📍 Departs from your hotel (Madinah Hilton)

No extra transport needed!

🕒 Your free days: Jan 12, 13, 16 - Tours available all dates

**Manasik (Ritual) Guide**

**Purpose:** Step-by-step guidance for performing Hajj and Umrah rituals
correctly.

**Umrah Guide:**

**Step 1: Entering Ihram**

-   Text: \"Before reaching Miqat, perform ghusl (ritual bath) and put
    on Ihram clothing\...\"

-   Video: 2-minute video showing how to wear Ihram

-   Audio: Talbiyah recitation with transliteration

    -   \"Labbayka Allahumma labbayk\...\"

    -   Transliteration shown below Arabic

**Step 2: Tawaf (Circling Kaaba)**

-   Text: \"Perform 7 circuits around the Kaaba, starting from Black
    Stone\...\"

-   Video: Overhead view showing direction and crowds

-   Audio: Duas for each circuit

-   Tips: \"It\'s okay if you can\'t reach Black Stone, gesture from
    distance\"

**Step 3: Sa\'i (Walking between Safa and Marwah)**

-   Text: \"Walk 7 times between hills of Safa and Marwah\...\"

-   Video: Actual footage of Sa\'i corridor

-   Audio: Duas for this ritual

-   Tips: \"Green lights mark men\'s jogging section, women walk
    normally\"

**Step 4: Halq or Taqsir (Hair cutting)**

-   Text: \"Men can shave head (Halq) or trim hair (Taqsir). Women trim
    small amount\...\"

-   Video: Demonstrating proper hair cutting

-   Tips: \"Barbers available near Haram for SAR 10-20\"

**Hajj Guide:**

**All Umrah steps PLUS:**

**Day 1 (8 Dhul Hijjah) - Mina:**

-   What to do in Mina

-   Tent location and facilities

-   Prayers to recite

-   What to bring

**Day 2 (9 Dhul Hijjah) - Arafat:**

-   Most important day of Hajj

-   Stand on Arafat from Dhuhr to Maghrib

-   Duas to make

-   \"If you miss Arafat, you\'ve missed Hajj\"

**Night (9-10 Dhul Hijjah) - Muzdalifah:**

-   Collect pebbles for stoning (49 or 70)

-   Sleep under open sky

-   Fajr prayer

**Day 3 (10 Dhul Hijjah) - Eid:**

-   Stoning of large Jamarat

-   Animal sacrifice

-   Halq (shaving)

-   Tawaf al-Ifadah

-   Sa\'i

**Days 4-5 (11-12 Dhul Hijjah) - Tashriq:**

-   Stone all three Jamarat after Dhuhr

-   Complete any missed rituals

**Day 6 - Departure:**

-   Farewell Tawaf (Tawaf al-Wada\')

**Multi-Language Support:**

-   Arabic, English, Urdu, Bahasa Indonesia, Turkish, French

-   Video subtitles in all languages

-   Audio duas in Arabic with transliteration in user\'s language

**Offline Access:**

-   All guides, videos, audios downloadable

-   Pre-download recommended before Hajj

-   Total size: \~500 MB

**GPS-Based Mina Navigation (Hajj)**

**Problem:**

-   Mina has 100,000+ tents across vast area

-   Pilgrims often lost

-   Difficult to find your tent among thousands

**Solution:**

**Tent Registration:**

1.  When booking Hajj package, tent number assigned

2.  Tent GPS coordinates stored:

    -   Tent #: A-1234

    -   Lat: 21.4167, Lon: 39.8833

3.  Saved in pilgrim\'s app

**Live Navigation:**

1.  Pilgrim opens app in Mina

2.  \"Navigate to My Tent\" button

3.  GPS shows:

    -   Pilgrim\'s current location (blue dot)

    -   Tent location (red pin)

    -   Walking route highlighted

    -   Distance and ETA

    -   Turn-by-turn directions

**Jamarat Navigation:**

1.  \"Navigate to Jamarat Bridge\" button

2.  Shows route from tent to Jamarat

3.  Updates route in real-time if pilgrim off track

**Real-Time Crowd Density:**

-   Integration with Ministry of Hajj crowd monitoring

-   Color-coded routes:

    -   Green: Light crowds, easy walking

    -   Yellow: Moderate crowds, slow walking

    -   Red: Very crowded, consider alternative route

-   Alternative route suggestions to avoid crowds

**Features:**

-   Works offline (maps pre-downloaded)

-   Voice navigation in pilgrim\'s language

-   \"Share my location\" - send to family/group

-   SOS button - sends location to emergency services

**Example Screen:**

📍 You are here

🎪 Your Tent: 450m away (6 minutes walk)

Route: Mostly Green ✅

Current crowd level: Light

\[Navigate Now\]

Alternative route available (adds 2 min, avoids crowd)

**Live Haram Broadcasts**

**Embedded Streams:**

-   Live video from Masjid al-Haram (Makkah)

-   Live video from Masjid an-Nabawi (Madinah)

-   Sourced from official Ministry feeds

-   24/7 availability

**Features:**

-   HD quality (adjusts based on connection)

-   Pause/resume

-   Full-screen mode

-   Picture-in-picture (watch while using other app features)

**Prayer Times Integration:**

-   Shows current prayer being performed

-   Countdown to next prayer

-   \"Prayer Starting in 5 min\" notification

**Fajr Adhan Alarm:**

1.  Pilgrim sets alarm in app

2.  Chooses: \"Haram Fajr Adhan\"

3.  App plays live stream at Fajr time

4.  Wake up to actual Fajr call from Haram

5.  Auto-stops after 5 minutes

6.  Option to continue playing

**Recording:**

-   Cannot download/record streams (copyright)

-   Can bookmark favorite moments

-   Replay last 24 hours

**Bandwidth Saving:**

-   Audio-only mode (for slow connections)

-   Quality settings: Low, Medium, High, Auto

**MODULE 18: B2B AGENT PORTAL**

**Purpose**

Dedicated portal for licensed travel agencies to access wholesale
pricing, manage group bookings, and integrate via API.

**Agent Verification**

**Required Documents:**

**1. Commercial Registration (CR):**

-   Upload scanned copy

-   System extracts via OCR:

    -   Company name

    -   CR number

    -   Registration date

    -   Expiry date

    -   Business activities

**2. Ministry of Tourism Operating License:**

-   License number entered manually

-   System calls Ministry of Tourism API to validate:

    -   License status (Active, Suspended, Expired)

    -   License type (Domestic, International, Hajj/Umrah)

    -   Expiry date

-   **Real-time validation** - instant approval if valid

**3. Bank Account Details:**

-   IBAN for settlements

-   Bank account holder name

-   Bank name

-   Account type (Business)

**4. Principal/Director ID:**

-   National ID or passport of company owner

-   Photo of owner

-   Contact email and mobile

**5. Sanctions List Screening:** System automatically checks company and
directors against:

-   **OFAC (US Office of Foreign Assets Control)**

-   **UN Sanctions List**

-   **Local Saudi sanctions list**

**If any match:** Automatic rejection with reason

**Automated Verification Checks:**

**Check 1: CR OCR Extraction**

-   Extract all data from uploaded CR

-   Verify CR number format (XXXXXXXXXX)

-   Check expiry date not passed

**Check 2: Ministry API Call**

POST https://api.mot.gov.sa/verify-license

{

\"license_number\": \"12345678\",

\"company_cr\": \"1234567890\"

}

Response:

{

\"status\": \"active\",

\"license_type\": \"hajj_umrah\",

\"expiry_date\": \"2027-12-31\",

\"company_name\": \"Al-Rahma Travel LLC\"

}

**Check 3: Bank Account Validation**

-   IBAN format check (SA followed by 22 digits)

-   Verify with bank (if API available)

**Verification States:**

**1. Submitted:**

-   Agent completed application

-   Documents uploaded

-   Awaiting automated checks

**2. Under Review:**

-   Automated checks complete

-   Manual review by B2B Partnerships Manager

-   Target: 24 hours

**3. Approved:**

-   All checks passed

-   Agent account activated

-   Welcome email sent with login credentials

**4. Rejected:**

-   Failed one or more checks

-   Specific reason provided:

    -   \"Ministry license expired\"

    -   \"Sanctions list match found\"

    -   \"CR document unreadable\"

-   Can reapply after 30 days with corrected docs

**5. Suspended:**

-   Previously approved but now suspended

-   Reasons: Non-payment, policy violations, complaints

-   Can appeal suspension

**Manual Review (24h Target):**

**B2B Partnerships Manager Reviews:**

-   All uploaded documents

-   Automated check results

-   Company background (web search, reputation)

-   Business plan (if submitted)

**Decision:**

-   Approve and activate account

-   Request additional documents

-   Reject with detailed reason

**Agent Portal Features**

**Dashboard:**

-   Total bookings this month

-   Total revenue

-   Commission earned

-   Pending bookings

-   Recent activity

-   Quick actions (New Booking, View Reports)

**B2B vs. B2C Pricing:**

**Wholesale (Net) Rates for Agents:**

-   Same inventory as retail platform

-   Lower prices (wholesale rates)

-   Agent adds their markup

-   Example:

    -   Retail (B2C): SAR 500/night

    -   Wholesale (B2B): SAR 400/night

    -   Agent\'s markup: SAR 100

    -   Agent sells to client: SAR 500

    -   Agent profit: SAR 100

**Price Display in Agent Portal:**

Madinah Hilton - Deluxe Room

Wholesale Price: SAR 400/night

Suggested Retail: SAR 500/night

Your Margin: SAR 100 (20%)

\[Book at Wholesale\] \[Customize Markup\]

**Customizable Markup:**

-   Agent can set markup % or fixed amount

-   Per property or global default

-   Applied automatically in invoices

**Group Booking Management**

**Create Group Booking:**

**Step 1: Group Details**

-   Group name (e.g., \"Cairo Umrah Group - March 2026\")

-   Group size (10-500 pilgrims)

-   Travel dates

**Step 2: Select Services**

-   Flights for all group members (can split across multiple flights if
    needed)

-   Hotel (block booking for X rooms)

-   Transport (bus/van for group)

-   Ziyarah tours (group rate)

**Step 3: Pilgrim List** Agent uploads Excel/CSV with columns:

-   Full Name

-   Passport Number

-   Date of Birth

-   Nationality

-   Gender

-   Room preference (single, double, etc.)

**System parses and validates:**

-   Correct data format

-   No duplicate passports

-   Passport expiry \>6 months

**Step 4: Room Allocation**

-   System suggests room allocation:

    -   Singles: 1 person per room

    -   Doubles: 2 people per room

    -   Triples: 3 people per room

-   Agent can manually adjust

-   Name display per room

**Step 5: Pricing**

-   Wholesale rate × group size

-   Group discount applied (if 20+ pilgrims)

-   Total amount shown

-   Payment terms (deposit, balance due date)

**Step 6: Confirm and Pay**

-   Agent pays deposit (typically 30%)

-   Balance due before travel

-   Invoice generated

**Group Document Management:**

**Bulk Upload:**

-   Passport photos (bulk upload zip file)

-   Visa application forms

-   Vaccination certificates

**Status Tracking:**

-   Dashboard shows visa status per pilgrim

-   Document checklist per pilgrim

-   Missing docs highlighted

**Group Itinerary:**

-   Auto-generated PDF

-   Shows all group members

-   Flight details, hotel, tours

-   Day-by-day schedule

-   Agent branding (logo, contact info)

**White-Label Booking Link**

**How It Works:**

**Step 1: Agent Gets Unique URL**

-   Each agent receives unique branded link:

    -   https://book.madinahspaces.com/alrahma

    -   /alrahma = agent\'s unique code

**Step 2: Agent Shares Link**

-   Share with clients via email, WhatsApp, website

-   Clients click link

**Step 3: Branded Experience**

-   Page displays agent\'s logo

-   Agent\'s contact info in footer

-   Agent\'s branding colors

-   Madinah Spaces branding minimal/hidden

**Step 4: Backend Processing**

-   Booking goes through Madinah Spaces backend

-   Payment processed by Madinah Spaces

-   Agent earns commission automatically

-   Client never knows about Madinah Spaces (white-label)

**Step 5: Commission Tracking**

-   All bookings via agent\'s link tagged with agent ID

-   Commission calculated automatically

-   Visible in agent dashboard

**Benefits for Agent:**

-   Looks like agent\'s own booking system

-   Builds brand recognition

-   No technical setup needed

-   All payments secured by platform

**Commission Calculation**

**Commission Structure:**

-   Set during agent onboarding

-   Typical range: 10-20% of booking value

-   Can vary by service type:

    -   Hotels: 15%

    -   Flights: 5%

    -   Packages: 12%

**Real-Time Commission Tracking:**

**Per Booking:**

Booking MS-56789

Total Value: SAR 3,000

Your Commission (15%): SAR 450

Status: Confirmed (Commission earned)

**Monthly Summary:**

March 2026

Total Bookings: 45

Total GBV: SAR 135,000

Total Commission: SAR 20,250

Paid Out: SAR 15,000

Pending: SAR 5,250

**Settlement:**

-   Commission paid monthly

-   On the 5th of each month for previous month

-   Only for completed bookings (check-in happened)

-   Paid via bank transfer to agent\'s registered IBAN

**Statement Download:**

-   PDF and Excel available

-   Shows all bookings and commission

-   Tax invoice included

**External REST API**

**Purpose:**

-   Allow large agents to integrate with their own systems

-   Programmatic booking creation

-   No manual portal usage needed

**Authentication:**

-   OAuth2

-   API key and secret provided during onboarding

-   Bearer token in Authorization header

**Endpoints:**

**Search Hotels:**

GET /api/v1/hotels/search

Query params:

\- city: makkah\|madinah\|jeddah

\- checkin: YYYY-MM-DD

\- checkout: YYYY-MM-DD

\- guests: integer

Response:

\[

{

\"hotel_id\": \"h_12345\",

\"name\": \"Madinah Hilton\",

\"stars\": 5,

\"price_per_night\": 400,

\"availability\": 15

},

\...

\]

**Check Availability:**

GET /api/v1/hotels/{hotel_id}/availability

Query params:

\- checkin, checkout, room_type

Response:

{

\"available\": true,

\"rooms_left\": 5,

\"price\": 400

}

**Create Booking:**

POST /api/v1/bookings

Body:

{

\"hotel_id\": \"h_12345\",

\"checkin\": \"2026-03-15\",

\"checkout\": \"2026-03-20\",

\"guests\": \[

{

\"name\": \"Ahmed Ali\",

\"passport\": \"AB123456\",

\...

}

\],

\"payment_method\": \"agent_credit\"

}

Response:

{

\"booking_id\": \"MS-78901\",

\"status\": \"confirmed\",

\"total\": 2000,

\"commission\": 300

}

**Cancel Booking:**

DELETE /api/v1/bookings/{booking_id}

Response:

{

\"cancelled\": true,

\"refund_amount\": 1800,

\"cancellation_fee\": 200

}

**Retrieve Booking:**

GET /api/v1/bookings/{booking_id}

Response:

{

\"booking_id\": \"MS-78901\",

\"status\": \"confirmed\",

\"hotel\": {\...},

\"guests\": \[{\...}\],

\"total\": 2000

}

**Webhooks:**

**Agent can configure webhook URL to receive:**

**Booking Confirmed:**

POST https://agent-system.com/webhooks/booking-confirmed

{

\"event\": \"booking.confirmed\",

\"booking_id\": \"MS-78901\",

\"timestamp\": \"2026-03-10T10:30:00Z\"

}

**Booking Cancelled:**

POST https://agent-system.com/webhooks/booking-cancelled

{

\"event\": \"booking.cancelled\",

\"booking_id\": \"MS-78901\",

\"reason\": \"customer_request\"

}

**Payment Received:**

POST https://agent-system.com/webhooks/payment-received

{

\"event\": \"payment.received\",

\"booking_id\": \"MS-78901\",

\"amount\": 2000

}

**API Rate Limiting:**

-   100 requests per minute per API key

-   Exceeding limit: HTTP 429 response

-   Higher limits available for premium agents

**Usage-Based Pricing:**

-   Free tier: 1,000 API calls/month

-   Standard: SAR 500/month for 10,000 calls

-   Premium: SAR 2,000/month for unlimited calls

-   Configurable per agent agreement

-   

**MODULE 19: B2B AGENT VERIFICATION**

**Purpose** Ensures only legitimate, licensed travel agencies gain
access to the B2B portal --- through a multi-step automated and manual
verification process covering business registration, government
licensing, sanctions screening, and bank account validation.

**Overview**

-   Verification Target: 24 hours from submission to decision

-   Automated Checks: CR validation, Ministry of Tourism API, sanctions
    screening, bank account format

-   Manual Review: B2B Partnerships Manager reviews all applications

-   Re-application: Allowed after 30 days with corrected documents

-   Suspension Appeals: Accepted via formal appeal process

**Required Documents**

1.  Commercial Registration (CR)

-   Upload scanned copy (front page minimum)

-   Must be current and not expired

-   System extracts via OCR:

    -   Company name

    -   CR number

    -   Registration date

    -   Expiry date

    -   Licensed business activities

2.  Ministry of Tourism Operating License

-   License number entered manually by applicant

-   System calls Ministry of Tourism API in real-time to validate:

    -   License status: Active, Suspended, or Expired

    -   License type: Domestic, International, or Hajj/Umrah

    -   Expiry date

-   Real-time validation --- instant result if API returns clear
    response

3.  Bank Account Details

-   IBAN for commission settlements

-   Bank account holder name (must match CR company name)

-   Bank name

-   Account type: Business accounts only (personal accounts not
    accepted)

4.  Principal / Director ID

-   National ID or passport of company owner or authorised director

-   Recent photograph of the individual

-   Direct contact email and mobile number

5.  Sanctions List Screening

-   System automatically checks company name and all listed directors
    against:

    -   OFAC (US Office of Foreign Assets Control)

    -   UN Consolidated Sanctions List

    -   Local Saudi sanctions list

-   If any match found: Application automatically rejected with reason
    stated

-   Agent can appeal sanctions match if they believe it is a false
    positive

**Automated Verification Checks**

Check 1: CR OCR Extraction

-   System extracts all data from uploaded CR document

-   Verifies CR number format (10-digit number)

-   Checks expiry date has not passed

-   If document unreadable: Agent prompted to re-upload a clearer scan

Check 2: Ministry of Tourism API Call

POST https://api.mot.gov.sa/verify-license

{

\"license_number\": \"12345678\",

\"company_cr\": \"1234567890\"

}

Response:

{

\"status\": \"active\",

\"license_type\": \"hajj_umrah\",

\"expiry_date\": \"2027-12-31\",

\"company_name\": \"Al-Rahma Travel LLC\"

}

-   If status is anything other than \"active\": Application flagged
    immediately

-   If company name in API response does not match CR: Flagged for
    manual review

-   If API is unavailable: Application held and retried every 30 minutes
    for up to 4 hours, then routed to manual review

Check 3: Bank Account Validation

-   IBAN format checked: Must begin with SA followed by 22 digits

-   Account holder name cross-checked against CR company name

-   If bank verification API available: Micro-validation call made to
    confirm account exists

-   If name mismatch: Flagged for manual review

Check 4: Sanctions Screening

-   Automated check runs against all three sanctions lists
    simultaneously

-   Takes under 10 seconds

-   Clear result: Proceeds to manual review stage

-   Match found: Application auto-rejected, reason logged, agent
    notified with appeal instructions

**Verification States**

1.  Submitted

-   Agent has completed application and uploaded all documents

-   Automated checks running in background

-   Agent sees: \"Your application is being reviewed. We will contact
    you within 24 hours.\"

2.  Under Review

-   All automated checks completed

-   Application now with B2B Partnerships Manager for manual review

-   Target decision time: 24 hours from this stage

3.  Approved

-   All checks passed, manual review satisfied

-   Agent account activated immediately

-   Welcome email sent with login credentials and getting started guide

-   Agent can log in and begin making bookings

4.  Rejected

-   Failed one or more checks

-   Specific reason provided to agent, for example:

    -   \"Ministry of Tourism license has expired\"

    -   \"Sanctions list match found for listed director\"

    -   \"CR document is unreadable --- please resubmit a clearer scan\"

    -   \"Bank account holder name does not match company registration\"

-   Agent may reapply after 30 days with corrected documentation

5.  Suspended

-   Account was previously approved and active but has since been
    suspended

-   Suspension reasons include: non-payment of outstanding balance,
    repeated policy violations, volume of upheld pilgrim complaints

-   Agent notified via email with reason and suspension duration

-   Agent may submit a formal appeal

**Manual Review Process**

Conducted by: B2B Partnerships Manager Target time: Within 24 hours of
automated checks completing

Reviewer checks:

-   All uploaded documents are legible and valid

-   Automated check results and any flags raised

-   Company background: basic web search and reputation check

-   Business activity matches the Hajj/Umrah sector

-   No prior rejected applications or known platform violations

Decision options:

-   Approve and activate account immediately

-   Request additional documents with specific instructions

-   Reject with detailed written reason

All manual review decisions are logged in the audit trail with reviewer
ID, timestamp, and reasoning.

**Agent Notification at Each Stage**

  -----------------------------------------------------------------------------
  **Event**          **Channel**   **Message**
  ------------------ ------------- --------------------------------------------
  Application        Email         \"We received your application. Review
  received                         within 24 hours.\"

  Additional docs    Email         Specific list of what is required
  needed                           

  Approved           Email         Login credentials + welcome guide

  Rejected           Email         Specific reason + reapplication instructions

  Suspended          Email         Reason + appeal instructions
  -----------------------------------------------------------------------------

**Security Considerations**

-   All uploaded documents stored encrypted at rest (AES-256)

-   Documents accessible only to B2B Partnerships Manager and Super
    Admin during review

-   After decision, documents retained for 7 years per regulatory
    requirement

-   Sanctions screening re-runs automatically every 90 days on all
    active agent accounts

-   If a previously clear agent appears on a sanctions list: Account
    suspended immediately, B2B Partnerships Manager and Compliance
    Officer alerted

**MODULE 20: EXTERNAL API & WHITE-LABEL**

**Purpose** Enables large travel agencies and technology partners to
integrate directly with the Madinah Spaces platform via a REST API for
programmatic booking management, and provides a white-label booking
experience so agents can offer the platform\'s full inventory under
their own brand.

**Overview**

-   API Standard: REST / JSON

-   Authentication: OAuth2 with API key and secret

-   Rate Limit: 100 requests per minute per API key (upgradeable)

-   White-Label: Agent-branded booking pages hosted on Madinah Spaces
    infrastructure

-   Commission Tracking: All bookings via API or white-label link
    auto-tagged to agent

**PART A: EXTERNAL REST API**

**Who It Is For**

-   Large travel agencies that have their own booking systems and want
    to connect programmatically

-   Technology partners building Hajj/Umrah products on top of the
    platform

-   Agents who want to automate group bookings without using the portal
    manually

**Authentication**

-   OAuth2 standard

-   Agent receives API key and secret during onboarding

-   All requests must include a Bearer token in the Authorization header

-   Tokens expire every 24 hours and must be refreshed using the refresh
    endpoint

-   All API traffic encrypted via TLS 1.3

**MODULE 21: HAJJ CONTROL TOWER DASHBOARD**

**Purpose**

Central operations hub for real-time monitoring, emergency response, and
platform-wide oversight during Hajj and regular operations.

**Real-Time Monitoring Screens**

**Screen 1: Live Booking Volume & Map**

**Booking Volume:**

-   Real-time counter: \"1,234 bookings today\"

-   Bookings per hour graph (last 24 hours)

-   Comparison to yesterday, last week, last year

-   Peak hour identification

**Geographic Map:**

-   World map showing booking origins

-   Heat map (darker = more bookings from that country)

-   Top 5 countries displayed

-   Clickable pins show breakdown by city

**Live Activity Feed:**

-   Real-time scroll of recent bookings:

10:32 AM - Booking MS-12345 - Ahmed from Egypt - Madinah Hilton

10:31 AM - Booking MS-12344 - Fatima from Indonesia - Umrah Package

10:30 AM - Booking MS-12343 - Ali from Pakistan - Flight Only

**Screen 2: Active Disputes Queue**

**Dispute Cards:** Each card shows:

-   Dispute ID

-   Pilgrim name

-   Dispute type (Booking Issue, Service Quality, etc.)

-   Severity (Low, Medium, High, Critical)

-   Time since submission

-   Assigned to (agent name or \"Unassigned\")

**Queue Stats:**

-   Total active disputes: 23

-   Unassigned: 5

-   Overdue (\>24h): 2

-   Average resolution time: 18 hours

**Priority Sorting:**

-   Critical first

-   Then by time waiting

-   Color-coded: Red (critical), Orange (high), Yellow (medium), Green
    (low)

**Screen 3: Supplier Performance Metrics**

**Supplier Cards:**

Madinah Hilton

✅ Confirmation Rate: 98%

⚠️ Cancellation Rate: 8%

✅ API Response Time: 210ms

📊 Total Bookings: 234

⭐ Average Rating: 4.7

**Alerts:**

-   Suppliers with \>15% cancellation rate flagged in red

-   Slow API response (\>1s) flagged

-   Below 3.5 rating flagged

**Screen 4: Fraud Alert Queue**

**Suspicious Transactions:**

-   Velocity check flags (5+ bookings from same IP in 1 hour)

-   Multiple failed payments

-   High-value bookings from new accounts

-   Mismatched billing/shipping addresses

**Each Alert Shows:**

-   Transaction ID

-   Amount

-   Reason for flag

-   User details

-   Risk score (1-100)

-   Actions: Approve, Decline, Request More Info

**Screen 5: Government API Status**

**5 APIs Monitored:**

-   Nusuk

-   Maqam

-   Tawakkalna

-   Absher

-   Muqeem

**For Each API:**

-   Status: 🟢 Operational / 🟡 Degraded / 🔴 Down

-   Average response time (last hour)

-   Success rate (%)

-   Failed requests in queue

-   Last successful call timestamp

**Example:**

Nusuk API: 🟢 Operational

Avg Response: 340ms

Success Rate: 99.2%

Queue: 3 retrying

Last Call: 2 seconds ago

**Alerts:**

-   Slack/email if any API goes red

-   Dashboard flashes red banner

**Screen 6: System Health Indicators**

**Infrastructure:**

-   CPU usage: 45% (green if \<70%, red if \>85%)

-   Memory usage: 62%

-   Database load: Normal

-   API gateway requests/sec: 450

**Services Status:**

-   User Service: 🟢 Healthy

-   Booking Service: 🟢 Healthy

-   Payment Service: 🟡 Degraded (slower than normal)

-   Search Service: 🟢 Healthy

-   (All 12 microservices listed)

**Recent Errors:**

-   Last 10 critical errors with timestamp

-   Clickable to view full error log

**Hajj Emergency Response Protocol**

**Activated During:**

-   Hajj peak days (8-13 Dhul Hijjah)

-   Ramadan last 10 days (high Umrah traffic)

-   Major incidents (system outage, supplier failure)

**SLA Changes:**

**Normal Operations:**

-   Accommodation issues: 24-48 hours resolution

-   Transport issues: 24-48 hours resolution

-   General support: 24 hours response

**Hajj Emergency Protocol:**

-   Accommodation issues: **2 hours resolution**

-   Transport issues: **2 hours resolution**

-   Critical issues: **30 minutes response**

**Fast-Track Queue:**

**Separate dashboard section appears:**

-   \"⚠️ HAJJ EMERGENCY QUEUE\"

-   Only shows Hajj-related urgent issues

-   Color-coded by time elapsed:

    -   Green: \<30 min old

    -   Orange: 30 min - 1 hour

    -   Red: \>1 hour (SLA breached)

**Example Issue:**

🚨 CRITICAL - Tent Not Available in Mina

Booking: MS-45678

Pilgrim: Ahmed Ali (Egypt)

Issue: Arrived at tent A-1234, no space available

Time: 35 minutes ago

\[Assign to Me\] \[Escalate\] \[View Details\]

**Resolution Actions:**

-   Find alternative tent immediately

-   Arrange emergency transport

-   Compensate pilgrim (voucher/refund)

-   Log supplier failure

**Team Mobilization:**

-   Operations Manager alerted immediately

-   On-call team activated

-   WhatsApp emergency group pinged

-   Senior leadership notified if critical

**Post-Incident:**

-   Incident report required

-   Root cause analysis

-   Supplier penalty if fault

-   Process improvement documented

**Dashboard Access & Permissions**

**Role-Based Views:**

**Operations Manager:**

-   Full access to all 6 screens

-   Can reassign disputes

-   Can trigger emergency protocols

-   Can suspend suppliers

**Customer Support:**

-   Access to Disputes Queue only

-   Can view booking details

-   Can message pilgrims/suppliers

**Trust & Safety:**

-   Access to Fraud Alert Queue

-   Can approve/decline transactions

-   Can ban users

**Finance Manager:**

-   No dashboard access (separate finance portal)

**Super Admin:**

-   Full access to everything

-   Can modify permissions

-   Can view audit logs

**MODULE 22: AUTOMATED MESSAGING & NOTIFICATIONS**

**Purpose**

Multi-channel notification system for booking confirmations, updates,
and alerts via SMS, push, email, and WhatsApp.

**Notification Channels**

**1. SMS (via Twilio or Infobip):**

-   Instant delivery (sub-second)

-   160 character limit (UTF-8)

-   Used for critical, time-sensitive messages

-   Delivery status tracked

**2. Push Notifications:**

-   In-app notifications (mobile app)

-   Appear in notification center when app closed

-   Clickable (opens relevant screen)

-   Rich content (images, actions)

**3. Email:**

-   Full HTML emails with branding

-   Can include attachments (PDF confirmations)

-   Longer content allowed

-   Tracked: sent, opened, clicked

**4. WhatsApp Business API:**

-   Rich formatting (bold, lists, emojis)

-   Can send images, PDFs

-   Two-way conversation possible

-   Higher engagement than SMS

-   Requires opt-in from user

**Notification Templates**

All templates available in **Arabic (RTL) and English**. Language
selection based on pilgrim\'s profile setting.

**Critical Notifications (SMS + Email Mandatory):**

**1. Booking Confirmation**

**SMS:**

Your booking MS-12345 is confirmed!

Madinah Hilton, Jan 10-15

Check-in: 3 PM

View details: \[short link\]

**Email:**

-   Full booking details

-   Hotel address and contact

-   Check-in instructions

-   PDF confirmation attached

-   Booking QR code

-   \"Add to Calendar\" button

**2. Permit Status Update**

**SMS:**

✅ Your Umrah permit is APPROVED!

Permit #UM-2026-12345

Valid: Jan 10-25, 2026

Download: \[link\]

**3. Cancellation Confirmation**

**SMS:**

Booking MS-12345 cancelled.

Refund: SAR 2,220

Processing time: 7-14 days

Questions? \[support link\]

**Email:**

-   Cancellation summary

-   Refund breakdown (shows deductions)

-   Processing timeline

-   Next steps if rebooking

**4. Refund Initiated**

**SMS:**

Your refund of SAR 2,220 is being processed.

Expected in your account: 7-14 business days

Ref: REF-56789

**5. Refund Completed**

**SMS:**

✅ Refund completed!

SAR 2,220 credited to card ending 1234

Check your statement.

**Non-Critical Notifications (Email or Push):**

**6. Check-In Reminder (48h before)**

**Email:**

Subject: Checking in Soon - Madinah Hilton

Hi Ahmed,

Your stay at Madinah Hilton begins in 2 days!

Check-In Details:

📅 Jan 10, 2026 from 3:00 PM

📍 King Fahd Rd, Madinah

📞 Host: +966 14 XXX XXXX

What to Bring:

✓ Passport

✓ Booking confirmation (attached)

✓ Umrah permit

\[View Full Details\] \[Message Host\]

**Push Notification:**

🏨 Checking in soon!

Madinah Hilton - Jan 10 at 3 PM

Tap to view details

**7. Review Request (4h after check-out)**

**SMS:**

How was your stay at Madinah Hilton?

Share your experience (2 min):

\[review link\]

**Email:**

-   Thank you message

-   Direct link to review form

-   \"Your feedback helps fellow pilgrims\"

**8. Waitlist Opportunity (slot opens)**

**SMS:**

🎉 Great news! A room opened up at Madinah Hilton for Jan 10-15.

You have 24 hours to book.

\[Book Now - expires in 23:45\]

**Push:**

-   Urgent notification sound

-   Full-screen alert (can\'t be ignored)

-   Timer countdown shown

**9. Date Change Confirmed**

**Email:**

Subject: Booking Updated - New Dates

Your booking has been successfully updated!

Old Dates: Jan 10-15

New Dates: Jan 20-25

Additional Charge: SAR 400

Charged to card ending 1234

Updated confirmation attached.

**10. Ziyarah Tour Reminder (24h before)**

**WhatsApp:**

🕌 Tour Tomorrow!

Makkah Historical Tour

📅 Jan 11, 2026 at 9:00 AM

📍 Meeting Point: Hotel Lobby

🚐 Bus departs at 9:00 AM sharp

What to Bring:

✓ Tour ticket (QR code)

✓ Water bottle

✓ Comfortable shoes

✓ Sun protection

See you tomorrow! 🌟

**11. Payment Reminder (Pending Payment)**

**Email (12h after booking):**

Subject: Complete Your Booking - Payment Pending

Hi Ahmed,

Your booking MS-12345 is almost complete!

Complete payment to confirm your room:

Amount: SAR 3,000

Deadline: 12 hours remaining

\[Complete Payment Now\]

Questions? Reply to this email.

**12. Visa Application Status Change**

**Push + Email:**

📄 Visa Status Update

Your visa application is now:

Under Review

We\'ll notify you of any updates.

Estimated time: 7-10 days

\[View Application\]

**Language Selection Logic**

**Determining Language:**

1.  Check pilgrim\'s profile language preference

2.  If not set: Detect from device language

3.  Fallback: English (default)

**RTL (Arabic) vs. LTR (English):**

-   Email templates have separate RTL/LTR versions

-   SMS content right-aligned for Arabic

-   WhatsApp renders RTL automatically

-   Push notifications use device locale

**Example SMS in Arabic:**

[تم تأكيد حجزك]{dir="rtl"} MS-12345!

[فندق المدينة هيلتون، 10-15 يناير]{dir="rtl"}

[تسجيل الوصول: 3 مساءً]{dir="rtl"}

[عرض التفاصيل]{dir="rtl"}: \[link\]

**Notification Preferences**

**User Control:**

-   Pilgrim can customize in Settings:

    -   Booking updates: SMS + Email (cannot disable - critical)

    -   Marketing offers: Email only, None

    -   Review requests: Push + Email, Email only, None

    -   Tips and guides: Email, None

**Opt-Out:**

-   Marketing emails have unsubscribe link

-   Critical notifications (booking, refund) cannot be disabled

-   WhatsApp requires opt-in

**Delivery Tracking**

**SMS:**

-   Delivery status: Sent, Delivered, Failed

-   If failed: Retry once, then alert Ops team

**Email:**

-   Open rate tracked (invisible pixel)

-   Click rate tracked (link clicks)

-   Bounce handling (invalid email = update user)

**Push:**

-   Delivered count

-   Opened count

-   Action taken (e.g., clicked button)

**Analytics Dashboard:**

-   \% delivery rate per channel

-   Avg open rate

-   Most engaged notification types

-   Failed delivery reasons

**MODULE 23: DISPUTE RESOLUTION CENTRE**

**Purpose**

Structured dispute handling system with categorization, investigation,
and compensation guidelines.

**Dispute Types**

**1. Booking Issue:**

-   Wrong room type assigned

-   No-show (property not expecting guest)

-   Overbooking (room not available despite booking)

-   Room condition different from photos

**2. Service Quality:**

-   Cleanliness below standard

-   Amenities missing (no WiFi despite listing)

-   Staff rude or unhelpful

-   Noise/disturbance issues

**3. Supplier Failure:**

-   Flight oversold (bumped from flight)

-   Hotel cancelled booking last-minute

-   Transport no-show

-   Tour cancelled

**4. Payment Issue:**

-   Charged wrong amount

-   Double-charged

-   Refund delayed/missing

-   Unauthorized charges

**Dispute Submission**

**How Pilgrim Files Dispute:**

**Step 1: Open Dispute**

-   Go to booking details

-   Click \"Report an Issue\"

-   Select issue type from list

**Step 2: Describe Issue**

-   Text description (500 chars max)

-   Upload photos/videos (evidence)

-   Select desired outcome:

    -   Full refund

    -   Partial refund

    -   Service credit

    -   Apology letter

**Step 3: Submit**

-   Dispute created with ID (DIS-12345)

-   Email confirmation sent

-   \"We\'re investigating and will respond within 24-48 hours\"

**Assignment to Specialist Team**

**Within 24 Hours:**

-   Dispute automatically assigned based on type:

    -   Booking Issues → Customer Support Agent

    -   Service Quality → Trust & Safety Analyst

    -   Supplier Failure → Operations Manager

    -   Payment Issues → Finance Manager

**Assignment Logic:**

-   Round-robin (distribute evenly)

-   Skip agents with \>10 active disputes (overloaded)

-   Escalate VIP customers to senior agents

**Agent Notification:**

-   Email: \"New dispute assigned: DIS-12345\"

-   Dashboard: Dispute appears in \"My Queue\"

-   Slack: Alert in #disputes channel

**Investigation Process**

**Target: 24-48 Hours**

**Agent Actions:**

**1. Review Evidence:**

-   Read pilgrim\'s description

-   View uploaded photos/videos

-   Check booking details and history

**2. Contact Supplier:**

-   Request supplier\'s version of events

-   Ask for evidence (CCTV, check-in logs, etc.)

-   Deadline: 24 hours to respond

**3. Verify Facts:**

-   Cross-check pilgrim and supplier accounts

-   Review property listing (compare photos)

-   Check transaction records

**4. Document Findings:**

-   Summary of issue

-   Pilgrim\'s claim vs. Supplier\'s response

-   Evidence reviewed

-   Recommendation

**Dispute Outcomes**

**Outcome 1: Refund Issued**

**When:**

-   Pilgrim\'s claim fully substantiated

-   Supplier admits fault

-   Clear policy violation

**Process:**

-   Calculate refund amount (full or partial)

-   Process refund

-   Notify pilgrim via email and SMS

-   Close dispute

**Example:**

Dispute DIS-12345 Resolved

We\'ve reviewed your case and agree the room did not match the listing.

Refund Issued: SAR 1,500 (50% of booking)

Processing Time: 5-7 business days

We\'ve also issued a warning to the supplier.

Thank you for your patience.

**Outcome 2: Partial Compensation (Vouchers/Points)**

**When:**

-   Minor inconvenience

-   Not severe enough for refund

-   Goodwill gesture

**Compensation Guidelines (Enforced):**

  -----------------------------------------------------------------------
  **Issue Severity**                    **Compensation**
  ------------------------------------- ---------------------------------
  Minor Inconvenience (e.g., delayed    500 loyalty points (SAR 50 value)
  check-in 30 min)                      

  Moderate Issue (e.g., room downgrade, 10-20% partial refund
  WiFi not working)                     

  Major Failure (e.g., missed Hajj      Full refund + 20% future discount
  ritual due to transport no-show)      

  Critical Safety Issue                 Full refund + legal escalation +
                                        permanent supplier ban
  -----------------------------------------------------------------------

**Example:**

Dispute DIS-12345 Resolved

We apologize for the WiFi issue during your stay.

Compensation:

✓ SAR 300 refund (10% of booking)

✓ 1,000 loyalty points added to your account

Use points on your next booking!

**Outcome 3: Supplier Remediation (Rebooking/Upgrade)**

**When:**

-   Supplier willing to make it right

-   Alternative solution acceptable to pilgrim

-   Faster than refund

**Actions:**

-   Supplier offers free upgrade

-   Supplier offers free night

-   Rebook at equal/better property

-   Supplier provides service credit

**Example:**

Dispute DIS-12345 Resolved

Great news! The supplier has offered to make things right:

Solution:

✓ Free upgrade to Deluxe Room (no extra charge)

✓ Complimentary breakfast for your stay

✓ Apology letter from hotel manager

Do you accept this resolution?

\[Accept\] \[Request Refund Instead\]

**Outcome 4: Escalation to Ministry of Tourism**

**When:**

-   Regulatory breach (unlicensed operation)

-   Safety violation

-   Fraud

-   Supplier unresponsive

-   Repeated offenses

**Process:**

1.  Agent prepares detailed report

2.  Compliance Officer reviews

3.  Submitted to Ministry of Tourism

4.  Ministry investigates

5.  Potential sanctions: fine, license suspension, criminal charges

6.  Pilgrim refunded by platform (platform seeks reimbursement from
    supplier)

**Example:**

Dispute DIS-12345 Escalated

We take this matter very seriously. Your case has been escalated to

the Saudi Ministry of Tourism for investigation.

Actions Taken:

✓ Full refund issued: SAR 3,000

✓ Supplier suspended from platform

✓ Ministry notified of safety violation

You\'ll be updated on the investigation outcome.

**Compensation Guidelines (Detailed)**

**Minor Inconvenience:**

-   Late check-in (\<1 hour)

-   Temporary amenity outage (\<2 hours)

-   Staff language barrier

**Compensation:** 500 loyalty points

**Moderate Issue:**

-   Room downgrade (booked Deluxe, got Standard)

-   Major amenity not working (AC, WiFi all day)

-   Cleanliness issue (dirty bathroom on arrival)

-   Wrong room type (booked King, got Twin)

**Compensation:** 10-20% partial refund

**Major Failure:**

-   No-show (supplier error, not pilgrim)

-   Supplier-initiated cancellation \<7 days before

-   Overbooking (no room on arrival)

-   Missed ritual due to transport/tour failure

**Compensation:** Full refund + 20% discount voucher for next booking

**Critical Safety Issue:**

-   Unsafe conditions (broken stairs, electrical hazard)

-   Health code violation (bed bugs, mold)

-   Security breach (theft by staff)

-   Fire safety violation

**Compensation:** Full refund + legal action consideration + supplier
ban

**Dispute Dashboard (Agent View)**

**My Disputes Queue:**

\[Filter: All \| Open \| Investigating \| Awaiting Response \|
Resolved\]

DIS-12345 - OPEN - High Priority

Type: Booking Issue (No-Show)

Pilgrim: Ahmed Ali

Assigned: 2 hours ago

Deadline: 22 hours remaining

\[Investigate\]

DIS-12344 - INVESTIGATING

Type: Service Quality (Cleanliness)

Pilgrim: Fatima Ibrahim

Awaiting supplier response (18h remaining)

\[View Details\]

DIS-12343 - RESOLVED

Type: Payment Issue (Wrong Charge)

Outcome: Refund Issued (SAR 500)

Closed: 1 day ago

\[View Report\]

**Agent Actions:**

-   View all evidence

-   Message pilgrim

-   Message supplier

-   Request more info

-   Propose resolution

-   Issue refund/compensation

-   Escalate to manager

-   Close dispute

**MODULE 24: DOCUMENT MANAGEMENT SYSTEM**

**Purpose**

Handles passport OCR, visa tracking, and document storage with high
accuracy and real-time status monitoring.

**Passport OCR**

**Purpose:** Auto-extract passport data to speed up profile completion
and reduce errors.

**How It Works:**

**Step 1: Capture Passport**

-   Pilgrim opens app camera

-   Frame guides shown (align passport bio page)

-   \"Hold steady\" instruction

-   Auto-capture when aligned

-   Or upload from gallery

**Step 2: OCR Processing**

-   Image sent to OCR engine (Cloud Vision API or similar)

-   Extracts fields using machine learning model

-   Parsing logic:

    -   Name: Locate \"Surname\" and \"Given Names\" fields

    -   Passport Number: Find \"Passport No.\" or similar

    -   Nationality: Extract country code

    -   DOB: Parse date format (DD/MM/YYYY or MM/DD/YYYY)

    -   Expiry: Parse expiry date

**Step 3: Validation**

-   Check passport number format (country-specific)

-   Verify expiry date not passed

-   Validate DOB (age \>18 for most cases)

-   Cross-check MRZ (Machine Readable Zone) if present

**Step 4: Auto-Fill**

-   Fields populated automatically in form

-   Pilgrim reviews and confirms

-   Can manually edit any field (OCR not perfect)

**Accuracy Target: 99%**

**Actual Performance:**

-   Clean, high-quality passports: 99.5%

-   Worn/damaged passports: 95%

-   Non-standard formats: 90%

**Manual Override Always Available:**

-   If OCR fails, manual entry option shown

-   \"OCR couldn\'t read your passport. Please enter details manually.\"

**Security:**

-   Passport image not stored permanently

-   Deleted after extraction

-   Only extracted data stored (encrypted)

**Visa Tracker Dashboard**

**Purpose:** Real-time visibility into all pilgrim visa applications for
admin monitoring.

**Admin Dashboard View:**

**Summary Stats:**

Total Applications: 1,234

✅ Approved: 890 (72%)

⏳ Under Review: 200 (16%)

📄 Submitted: 100 (8%)

❌ Rejected: 44 (4%)

**Applications Table:**

  ----------------------------------------------------------------------------------------------------
  **Pilgrim   **Passport**   **Nationality**   **Status**   **Submitted**   **Days      **Action**
  Name**                                                                    Pending**   
  ----------- -------------- ----------------- ------------ --------------- ----------- --------------
  Ahmed Ali   AB123456       Egypt             Under Review Jan 5           5 days      \[View\]

  Fatima Khan PK987654       Pakistan          Approved     Jan 3           \-          \[Download\]

  Ali Hassan  SA112233       Saudi             Not Required \-              \-          \-
  ----------------------------------------------------------------------------------------------------

**Filters:**

-   Status (Submitted, Under Review, Approved, Rejected)

-   Nationality

-   Submitted date range

-   Days pending (overdue applications)

**Actions:**

-   View application details

-   Download visa (if approved)

-   Contact pilgrim

-   Escalate to Maqam support (if delayed)

**Alerts:**

-   Applications pending \>14 days flagged red

-   Rejected applications alert Ops team

**Per-Pilgrim Details:**

**Clicking \"View\" Shows:**

Visa Application #VA-12345

Pilgrim: Ahmed Ali

Passport: AB123456

Nationality: Egypt

Type: Umrah Visa

Status: Under Review

Submitted: Jan 5, 2026

Last Updated: Jan 8, 2026

Documents Uploaded:

✅ Passport Photo

✅ Recent Photograph

✅ Vaccination Certificate

✅ Travel Insurance

Timeline:

Jan 5 - Submitted

Jan 6 - Under Review (Maqam)

Jan 8 - Additional Document Requested

Jan 8 - Document Uploaded

Current - Awaiting Decision

\[Download Application\] \[Contact Pilgrim\] \[Escalate\]

**Escalation:**

-   If visa delayed beyond normal timeframe

-   Ops Manager can contact Maqam directly

-   Provide application reference

-   Request status update

**Document Storage**

**What\'s Stored:**

-   Passports (data only, not images)

-   Visas (PDF)

-   Permits (PDF with QR)

-   Flight tickets (PDF)

-   Hotel vouchers (PDF)

-   Insurance certificates (PDF)

-   Vaccination records (PDF)

**Storage:**

-   Encrypted at rest (AES-256)

-   Stored in S3 or equivalent

-   Access logged (who viewed, when)

-   Retention: 7 years (regulatory requirement)

**Access Control:**

-   Pilgrims: Own documents only

-   Agents: Clients\' documents only

-   Admins: All documents (with justification logged)

**Sharing:**

-   Pilgrims can share documents via secure link

-   Link expires in 24 hours

-   Link requires password (sent separately via SMS)

**MODULE 25: ANALYTICS & BUSINESS INTELLIGENCE**

**Purpose** Provides real-time and historical insights across bookings,
revenue, user behaviour, supplier performance, and platform health ---
enabling data-driven decision-making for all teams.

**Overview**

-   Data Warehouse: Amazon Redshift or Google BigQuery

-   BI Tool: Metabase (internal dashboards) + custom React dashboards
    (external-facing reports)

-   ETL Pipeline: Apache Airflow --- operational data synced every 15
    minutes, historical data daily

-   Real-Time Streaming: Apache Kafka for live event streaming
    (bookings, payments, logins)

-   Data Retention: Raw events 2 years; aggregated reports 7 years

-   Access Control: Role-based --- each team sees only their relevant
    dashboards

**Dashboard Sections**

**1. Executive Dashboard**

For: CEO, COO, Senior Leadership Refresh: Daily at 7:00 AM

Metrics shown:

-   Gross Booking Value (GBV): today, this week, this month, vs. same
    period last year

-   Total bookings and average booking value

-   Revenue breakdown by service type: Accommodation, Flights,
    Transport, Ziyarah, Packages

-   Active pilgrims currently in-destination vs. upcoming pilgrim count

-   Net Promoter Score (NPS): rolling 30-day average

-   Top 10 countries by booking volume with percentage share

-   Platform uptime percentage and incident summary for the period

Example Snapshot:

Today --- March 11, 2026

Gross Booking Value: SAR 1,234,500 (+18% vs. yesterday)

New Bookings: 234 (+12%)

Active Pilgrims: 4,567

Average Booking Value: SAR 5,276

NPS Score: 72 (Good)

Top Country: Pakistan (23% of bookings)

Platform Uptime: 99.97%

**2. Revenue & Finance Dashboard**

For: Finance Manager, CFO Refresh: Hourly

Metrics shown:

-   Daily, weekly, monthly, and annual revenue charts with trend lines

-   Revenue by channel: Direct (app/web), B2B Agent, API/White-Label

-   Commission earned vs. commission paid out to agents

-   Refunds issued: total amount, count, and reason breakdown

-   Payment method mix: Card, BNPL, Bank Transfer, Digital Wallets

-   Failed payment rate and recovery rate (pilgrims who retried and
    succeeded)

-   Outstanding amounts: deposits received vs. balances not yet
    collected

-   Supplier disbursement schedule: paid, pending, and overdue

-   Currency conversion P&L: gains and losses from FX rate fluctuations

-   BNPL provider settlements: amounts collected and transferred

**3. Booking Operations Dashboard**

For: Operations Manager, Customer Support Refresh: Every 5 minutes

Metrics shown:

-   Bookings created in the last hour, last 24 hours, and last 7 days

-   Booking funnel with drop-off rates at each step:

    -   Search performed

    -   Listing viewed

    -   Checkout started

    -   Payment attempted

    -   Booking completed

-   Drop-off rate breakdown by device type (iOS, Android, Web) and
    nationality

-   Booking status distribution: Confirmed, Pending Permit, Pending
    Approval, Cancelled, In Progress, Completed

-   Cancellation rate and top cancellation reasons

-   Permit issuance success rate via Nusuk API and current queue depth

-   Average time from booking completion to permit issuance

-   Waitlist metrics: positions filled per day, average wait time,
    conversion rate

-   Request to Book acceptance rate: how often hosts accept vs. decline

**4. Pilgrim Behaviour Dashboard**

For: Product Team, Marketing Team Refresh: Daily

Metrics shown:

-   New vs. returning pilgrim ratio

-   Registration to first booking conversion rate

-   Most searched destinations, date ranges, and room types

-   Average number of sessions before a booking is completed

-   Top exit pages: where pilgrims leave the platform without completing
    a booking

-   Device breakdown: iOS, Android, Web (desktop vs. mobile)

-   Language preference distribution across all active users

-   Feature adoption rates:

    -   OCR passport scanning usage vs. manual entry

    -   Manasik Guide downloads

    -   GPS Mina navigation activations

    -   Live Haram broadcast views

-   Push notification open rates and action rates by template type

-   Review submission rate: what percentage of eligible pilgrims leave a
    review

**5. Supplier Performance Dashboard**

For: B2B Partnerships Manager, Operations Manager Refresh: Daily

Metrics per supplier:

  ------------------------------------------------------------------------------
  **Metric**      **Definition**                      **Target**   **Alert
                                                                   Threshold**
  --------------- ----------------------------------- ------------ -------------
  Confirmation    \% of bookings confirmed without    \>95%        \<90%
  Rate            issues                                           

  Cancellation    \% of supplier-initiated            \<5%         \>15%
  Rate            cancellations                                    

  API Response    Average time to return availability \<500ms      \>1,000ms
  Time                                                             

  Overbooking     \% of bookings where room           0%           Any
  Rate            unavailable on arrival                           occurrence

  Average Rating  Average pilgrim rating across all   \>4.5 stars  \<3.5 stars
                  reviews                                          

  Dispute Rate    Upheld disputes per 100 bookings    \<2%         \>5%

  Response Rate   \% of pilgrim messages replied to   \>90%        \<70%
                  within 24h                                       
  ------------------------------------------------------------------------------

Additional views:

-   Ranked supplier leaderboard by overall score

-   Suppliers currently under warning or penalty flagged at top

-   Month-on-month trend per supplier

-   Drill down: view individual bookings and disputes per supplier

**6. Support & Quality Dashboard**

For: Customer Support Manager Refresh: Every 15 minutes

Metrics shown:

-   Total open tickets and disputes by current status

-   Average first response time and average resolution time

-   SLA compliance rate: percentage of disputes resolved within target
    timeframe

-   Most common dispute types ranked by volume

-   Escalation rate: disputes escalated to Ops Manager or Ministry of
    Tourism

-   Re-opened dispute rate: cases marked resolved but disputed again by
    pilgrim

-   Agent performance table:

  ------------------------------------------------------------------------
  **Agent     **Tickets This  **Avg Resolution   **CSAT     **SLA
  Name**      Week**          Time**             Score**    Compliance**
  ----------- --------------- ------------------ ---------- --------------
  Rania Ahmed 34              18 hours           4.7        97%

  Tariq       28              22 hours           4.4        91%
  Hassan                                                    

  Sara Malik  41              16 hours           4.8        99%
  ------------------------------------------------------------------------

**7. B2B Agent Dashboard**

For: B2B Partnerships Manager Refresh: Daily

Metrics shown:

-   Total active agents by region and country

-   New agent applications: submitted, under review, approved, rejected
    this month

-   Top 20 agents by GBV and commission earned

-   Agent booking volume trend: month-on-month

-   Agents with zero bookings in the last 30 days (inactive flag)

-   White-label link performance: visits, conversion rate, revenue per
    agent

-   API usage by agent: calls made, error rates, quota consumption

-   Commission payable this month: total and breakdown per agent

**Reports & Exports**

Scheduled Reports (auto-generated and emailed):

  ------------------------------------------------------------------------
  **Report**                      **Recipients**        **Schedule**
  ------------------------------- --------------------- ------------------
  Daily Revenue Summary           Finance Team          Every day at 8:00
                                                        AM

  Weekly Booking Report           Ops + Senior          Every Monday
                                  Leadership            

  Monthly Supplier Scorecard      B2B Partnerships      1st of each month

  Monthly Agent Commission        Each Agent            1st of each month
  Statement                                             

  Quarterly Platform Health       Board / Senior        End of each
  Report                          Leadership            quarter
  ------------------------------------------------------------------------

Ad-Hoc Reports:

-   Any admin can generate custom reports using Metabase query builder

-   Filters available: date range, country, service type, supplier,
    agent, booking status, device type

-   Export formats: CSV, Excel, PDF

-   Bulk exports of more than 10,000 records require dual approval (see
    Module 26)

Key Report Library:

  -----------------------------------------------------------------------
  **Report Name**    **Description**                       **Primary
                                                           Users**
  ------------------ ------------------------------------- --------------
  GBV by Country     Gross booking value segmented by      Finance,
                     pilgrim nationality                   Marketing

  Conversion Funnel  Search-to-booking conversion at each  Product,
                     step                                  Marketing

  Permit Issuance    All permits issued with status and    Ops,
  Log                timing                                Compliance

  Refund Analysis    Refunds by reason, supplier, and      Finance, Ops
                     amount                                

  Agent Performance  Bookings, GBV, and commission per     B2B
                     agent                                 Partnerships

  Supplier Dispute   Disputes per supplier with outcome    Ops, Trust &
  Summary            breakdown                             Safety

  Visa Status Report All visa applications grouped by      Ops,
                     status and nationality                Compliance

  Seasonal Demand    Predicted booking volume by date      Ops, Finance
  Forecast           based on historical data              

  Waitlist           Waitlist offers sent vs. accepted vs. Product, Ops
  Conversion Report  expired                               

  Review Quality     Average ratings by category across    Trust & Safety
  Report             all suppliers                         
  -----------------------------------------------------------------------

**Data Privacy & Governance**

-   All analytics data anonymised or pseudonymised at source --- no
    direct PII in BI queries

-   Pilgrim names, passport numbers, and contact details excluded from
    all analytics exports

-   GDPR and Saudi PDPL compliant data handling throughout the pipeline

-   Data access requests managed by Compliance Officer (see Module 26)

-   Anonymisation rules: full names replaced with pilgrim_id; passport
    replaced with hashed identifier; phone numbers excluded entirely

-   Any new dashboard or report accessing pilgrim-level data must be
    reviewed by Compliance Officer before deployment

**MODULE 26: AUDIT & COMPLIANCE SYSTEM**

**Purpose** Maintains an immutable, comprehensive audit trail of all
system actions, ensures regulatory compliance across multiple
jurisdictions, and manages data privacy obligations under GDPR, Saudi
PDPL, and Ministry of Hajj & Umrah requirements.

**Overview**

-   Audit Log Storage: Isolated, append-only system --- no admin can
    edit or delete entries

-   Log Retention (Financial): 7 years

-   Log Retention (Access logs): 3 years

-   Log Retention (Account actions): 7 years

-   Compliance Frameworks: GDPR (EU), Saudi PDPL, PCI DSS, Ministry of
    Hajj & Umrah regulations

-   Privacy Officer: Compliance & Regulatory Officer (see Module 3 ---
    RBAC)

-   Audit Access: Super Admin (view only) and Compliance Officer

**Audit Logging**

What Is Logged:

Every significant action taken on the platform by any user type ---
admin, agent, pilgrim, or automated system --- is captured in full.

  -------------------------------------------------------------------------
  **Category**   **Events Captured**
  -------------- ----------------------------------------------------------
  User Actions   Login, logout, failed login attempts, password change, MFA
                 setup or bypass, account deletion request

  Booking        Created, modified, cancelled, payment taken, refund
  Actions        issued, permit requested, permit issued

  Document       Document viewed, downloaded, shared, deleted
  Access         

  Admin Actions  Role assignment or removal, account suspension, bulk data
                 export, supplier ban, pricing changes

  Financial      Payment processed, refund approved, commission settled,
  Actions        supplier disbursement made

  Government API Every call to Nusuk, Maqam, Tawakkalna, Absher, and Muqeem
                 with full request, response, and timestamp

  System Events  Service restarts, configuration changes, security alerts,
                 SSL certificate renewals, failed health checks
  -------------------------------------------------------------------------

Log Record Structure:

Every log entry captures the following fields:

{

\"log_id\": \"LOG-20260311-00459234\",

\"timestamp\": \"2026-03-11T10:32:45.123Z\",

\"user_id\": \"USR-12345\",

\"user_role\": \"operations_manager\",

\"action_type\": \"refund.approved\",

\"resource\": \"booking:MS-56789\",

\"before\": { \"status\": \"cancelled\", \"refund_amount\": 0 },

\"after\": { \"status\": \"refunded\", \"refund_amount\": 1500 },

\"ip_address\": \"197.x.x.x\",

\"device\": \"Chrome 122 / Windows 11\",

\"session_id\": \"SES-ABCDE12345\"

}

Log Integrity:

-   Logs written to append-only storage --- no update or delete
    operations are possible at any level

-   Each log record cryptographically signed with HMAC-SHA256

-   Hash chain maintained: each record includes the hash of the previous
    record for tamper detection

-   Super Admin cannot edit or delete logs --- this is a hard system
    constraint, not a permission setting

-   Automated integrity verification runs every 24 hours

-   Any integrity failure generates immediate alert to Compliance
    Officer and Super Admin

**Two-Person Authorisation**

The following high-risk actions require approval from two separate
authorised users before execution:

  -----------------------------------------------------------------------
  **Action**                 **Authoriser 1**    **Authoriser 2**
  -------------------------- ------------------- ------------------------
  Refund over SAR 50,000     Finance Manager     Finance Director or CFO

  Permanent account deletion Operations Manager  Compliance Officer

  Supplier permanent ban     B2B Partnerships    Operations Manager
                             Manager             

  Government API credential  Super Admin         Compliance Officer
  change                                         

  Platform-wide pricing      Finance Manager     COO or CEO
  change                                         

  Bulk data export over      Requesting Admin    Compliance Officer
  10,000 records                                 

  Admin role assignment or   Super Admin         Second Super Admin (if
  removal                                        available)
  -----------------------------------------------------------------------

Process:

1.  First authoriser initiates the action and submits for approval

2.  Second authoriser receives email and in-dashboard alert

3.  Second authoriser reviews and approves or rejects

4.  If approved: Action executed and both approvals recorded in audit
    log

5.  If rejected: Action blocked, reason logged, first authoriser
    notified

6.  Requests expire after 24 hours if second approver does not act ---
    action cancelled and must be resubmitted

**Data Privacy & Regulatory Compliance**

GDPR & Saudi PDPL Obligations:

-   Right of Access: Pilgrims can request a full export of all personal
    data held --- fulfilled within 30 days

-   Right to Erasure: Pilgrims can request deletion of personal data ---
    fulfilled within 30 days subject to retention requirements

-   Right to Portability: Personal data exportable in machine-readable
    format (JSON or CSV)

-   Right to Correction: Pilgrims can request correction of inaccurate
    personal data

-   Data Minimisation: Only data necessary for service delivery is
    collected --- no unnecessary fields

-   Consent Management: Marketing communications require explicit opt-in
    at registration

-   Privacy by Design: All new platform features reviewed by Compliance
    Officer before deployment

Data Privacy Request Workflow:

Step 1: Pilgrim submits request via Settings → Privacy → \"Make a Data
Request\" Step 2: Request categorised as: Access, Erasure, Portability,
or Correction Step 3: Pilgrim identity re-verified (re-authentication
required before request accepted) Step 4: Compliance Officer notified
--- must review within 5 business days Step 5: For Erasure requests:
Retention requirements checked first

-   Data that must be kept (booking records, financial transactions,
    permit logs): retained but anonymised

-   Data that can be deleted (profile details, preferences,
    communication history): deleted Step 6: Action taken and pilgrim
    notified of outcome with details of what was done Step 7: Entire
    request, review, and outcome logged in audit trail

**Regulatory Compliance**

Ministry of Hajj & Umrah Requirements:

-   All pilgrim permit data retained for 7 years minimum

-   Operator quota compliance monitored in real-time

-   Any quota breach reported to Ministry within 24 hours

-   Annual compliance report submitted to Ministry

PCI DSS Compliance:

-   No card data stored on Madinah Spaces servers at any point

-   All payment processing handled by PCI DSS Level 1 compliant gateways

-   Annual PCI compliance audit conducted by approved QSA

-   Penetration testing conducted twice per year

Saudi PDPL (Personal Data Protection Law):

-   Data localisation: Saudi resident data stored on servers within
    Saudi Arabia or approved jurisdictions

-   Cross-border transfers only to countries with adequate protection
    levels

-   Data processing agreements in place with all third-party processors

-   Annual PDPL compliance review by Compliance Officer

**Compliance Monitoring**

Automated Compliance Checks (run daily):

-   Expired agent licenses flagged for renewal reminder

-   Passports expiring within 6 months of upcoming travel flagged to
    pilgrim and agent

-   Supplier licenses expiring within 30 days flagged to B2B
    Partnerships Manager

-   Dormant admin accounts (60+ days no login) flagged for suspension
    review

-   Sanctions list re-screening for all active agents (runs every 90
    days)

Compliance Dashboard (Compliance Officer view):

-   Open data privacy requests with status and days remaining

-   Upcoming regulatory deadlines (license renewals, annual reports)

-   Recent audit log anomalies flagged by integrity checks

-   Two-person authorisation requests pending second approval

-   Sanctions screening results from last 90-day run

-   List of admin accounts approaching dormancy threshold

**Incident Response**

What Constitutes a Compliance Incident:

-   Unauthorised access to pilgrim personal data

-   Data breach or suspected data breach

-   Government API credential exposure

-   Audit log integrity failure

-   Payment data exposure

Response Process:

1.  Incident detected (automated alert or manual report)

2.  Compliance Officer notified immediately --- must respond within 1
    hour

3.  Incident contained: affected systems isolated if necessary

4.  Impact assessed: how many pilgrims affected, what data exposed

5.  If personal data involved: Regulatory notification required within
    72 hours (GDPR requirement)

6.  Affected pilgrims notified with clear explanation of what happened
    and what is being done

7.  Post-incident report completed within 7 days

8.  Remediation steps implemented and verified

**MODULE 27: PERFORMANCE MONITORING**

**Purpose** Provides real-time visibility into platform health,
infrastructure performance, API uptime, and service reliability ---
ensuring issues are detected and resolved before they impact pilgrims or
operations.

**Overview**

-   Monitoring Stack: Prometheus (metrics collection), Grafana
    (dashboards), PagerDuty (alerting)

-   Log Aggregation: ELK Stack (Elasticsearch, Logstash, Kibana)

-   Uptime Target: 99.9% (maximum 43 minutes downtime per month)

-   API Response Target: Under 200ms at 95th percentile

-   On-Call Rotation: Engineering team, 24/7 coverage

-   Incident Response SLA: Critical --- 15 minutes; High --- 1 hour;
    Medium --- 4 hours

**Infrastructure Monitoring**

Server & Container Metrics (monitored continuously):

  ------------------------------------------------------------------------
  **Metric**       **Green          **Warning          **Critical
                   Threshold**      Threshold**        Threshold**
  ---------------- ---------------- ------------------ -------------------
  CPU Utilisation  \<70%            70--85%            \>85%

  Memory Usage     \<75%            75--90%            \>90%

  Disk Usage       \<70%            70--85%            \>85%

  Network I/O      Normal baseline  +50% above         +100% above
                                    baseline           baseline

  Pod Restart      0 in last hour   1--3 in last hour  \>3 in last hour
  Count                                                
  ------------------------------------------------------------------------

Auto-Scaling Triggers:

-   CPU or memory exceeds 70%: Kubernetes auto-scales by adding pods

-   Scale-up time target: new pods ready within 90 seconds

-   Scale down: triggered when utilisation drops below 40% for 10
    consecutive minutes

-   Maximum scale: 10x normal capacity (pre-tested before each Hajj
    season)

**Service Health Monitoring**

All 12 microservices monitored individually:

  -----------------------------------------------------------------------
  **Service**               **Health Check**   **Expected Response**
  ------------------------- ------------------ --------------------------
  User Service              GET /health        HTTP 200, \<50ms

  Booking Service           GET /health        HTTP 200, \<50ms

  Payment Service           GET /health        HTTP 200, \<50ms

  Search Service            GET /health        HTTP 200, \<100ms

  Notification Service      GET /health        HTTP 200, \<50ms

  Document Service          GET /health        HTTP 200, \<50ms

  Permit Service            GET /health        HTTP 200, \<50ms

  Inventory Service         GET /health        HTTP 200, \<50ms

  Review Service            GET /health        HTTP 200, \<50ms

  Analytics Service         GET /health        HTTP 200, \<100ms

  Transport Service         GET /health        HTTP 200, \<50ms

  Agent Service             GET /health        HTTP 200, \<50ms
  -----------------------------------------------------------------------

Health check frequency: Every 30 seconds If a service fails 3
consecutive checks: Marked as degraded, alert triggered If a service
fails 5 consecutive checks: Marked as down, critical alert, on-call
engineer paged

Circuit Breaker Status:

-   Each inter-service dependency monitored for circuit breaker state

-   Closed (normal), Open (failing), Half-Open (recovering) states
    tracked in real-time

-   Any circuit breaker in Open state for more than 5 minutes: Escalated
    to engineering lead

**API Performance Monitoring**

Key Performance Indicators tracked per endpoint:

-   Response time: P50, P95, P99 percentiles

-   Error rate: percentage of 4xx and 5xx responses

-   Throughput: requests per second

-   Apdex score: user satisfaction score based on response time
    thresholds

Performance Targets:

  ------------------------------------------------------------------------
  **Endpoint Type**       **P95         **P99         **Max Error Rate**
                          Target**      Target**      
  ----------------------- ------------- ------------- --------------------
  Search                  \<3,000ms     \<5,000ms     \<0.5%

  Booking creation        \<2,000ms     \<4,000ms     \<0.1%

  Payment processing      \<3,000ms     \<5,000ms     \<0.1%

  Authentication          \<200ms       \<500ms       \<0.1%

  Document retrieval      \<500ms       \<1,000ms     \<0.5%

  General API calls       \<200ms       \<500ms       \<1.0%
  ------------------------------------------------------------------------

Alerts triggered when:

-   P95 response time exceeds target for 5 consecutive minutes

-   Error rate exceeds threshold for 3 consecutive minutes

-   Throughput drops by more than 50% vs. same time yesterday (possible
    outage)

**Government API Monitoring**

All 5 government APIs monitored with dedicated dashboards:

Per API metrics tracked:

-   Current status: Operational, Degraded, or Down

-   Average response time over last 1 hour

-   Success rate percentage

-   Number of failed requests currently in retry queue

-   Timestamp of last successful call

Degraded Definition: Response time more than 2x normal average for 10+
consecutive minutes Down Definition: 5 or more consecutive failed
requests with no successful response

Example Status View:

Nusuk API 🟢 Operational Avg: 340ms Success: 99.2% Queue: 3 retrying

Maqam API 🟢 Operational Avg: 520ms Success: 98.7% Queue: 0

Tawakkalna API 🟡 Degraded Avg: 2,100ms Success: 94.1% Queue: 12
retrying

Absher API 🟢 Operational Avg: 280ms Success: 99.8% Queue: 0

Muqeem API 🔴 Down Avg: --- Success: 0% Queue: 47 retrying

Alert Actions by Status:

-   Degraded: Slack alert to Engineering and Ops channel, monitoring
    increased to every 10 seconds

-   Down: PagerDuty critical alert to on-call engineer, Ops Manager
    notified, Hajj Control Tower dashboard flashes red banner

-   Down for more than 30 minutes: Escalate to Engineering Lead and CTO

Retry Queue Management:

-   Failed government API calls queued in Redis

-   Retry schedule: 5 min, 10 min, 20 min, 40 min, then every 30 min

-   Maximum retry window: 4 hours

-   After 4 hours: Escalate to manual intervention, pilgrim and agent
    notified of delay

**Database Performance Monitoring**

PostgreSQL (Primary Transactional Database):

-   Query execution time: alert if any query exceeds 1 second in
    production

-   Connection pool utilisation: alert if above 80%

-   Replication lag: alert if replica lags primary by more than 10
    seconds

-   Dead tuple bloat: alert if vacuum needed

-   Slow query log: all queries above 500ms logged and reviewed weekly

Redis (Cache & Session Store):

-   Memory utilisation: alert if above 80% of allocated memory

-   Cache hit rate: alert if drops below 80% (indicates cache
    invalidation issue)

-   Eviction rate: alert if keys being evicted (memory pressure)

-   Connection count: alert if approaching maximum connections

Elasticsearch (Search Index):

-   Index health: Green (all shards active), Yellow (replicas missing),
    Red (primary shard missing)

-   Search query latency: alert if P95 exceeds 100ms

-   Indexing rate: monitor for drops that could indicate pipeline
    failures

-   Disk usage per node: alert at 75% capacity

**Error Tracking & Alerting**

Error Classification:

  --------------------------------------------------------------------------------
  **Severity**   **Definition**             **Response   **Who Gets Alerted**
                                            Time**       
  -------------- -------------------------- ------------ -------------------------
  Critical       Platform down or payment   15 minutes   On-call engineer +
                 failures                                Engineering Lead + CTO

  High           Major feature broken       1 hour       On-call engineer +
                 (search, booking creation)              Engineering Lead

  Medium         Minor feature degraded,    4 hours      On-call engineer
                 non-critical errors                     

  Low            Cosmetic bugs, minor UX    Next         Engineering team Slack
                 issues                     business day channel
  --------------------------------------------------------------------------------

Alert Channels:

-   PagerDuty: Critical and High alerts (phone call + SMS to on-call
    engineer)

-   Slack #alerts-critical: Critical alerts

-   Slack #alerts-high: High alerts

-   Slack #alerts-monitoring: Medium and Low alerts

-   Email: Daily digest of all Medium and Low alerts to Engineering Lead

On-Call Rotation:

-   24/7 coverage maintained via rotating weekly on-call schedule

-   Primary on-call: First point of contact for all alerts

-   Secondary on-call: Escalation if primary does not acknowledge within
    15 minutes

-   Engineering Lead: Final escalation for unresolved critical incidents

**Synthetic Monitoring**

Automated end-to-end tests run every 5 minutes from external locations
to simulate real pilgrim journeys:

Test 1: Search Flow

-   Search for hotels in Madinah for next weekend

-   Verify results return within 3 seconds

-   Verify at least 5 results returned

-   Verify proximity scores present

Test 2: Booking Flow

-   Log in as test pilgrim account

-   Search and select a test property

-   Proceed to checkout

-   Verify payment page loads correctly

-   Verify booking confirmation is generated (using test payment
    credentials)

Test 3: Document Access

-   Log in as test pilgrim

-   Navigate to Digital Wallet

-   Verify documents load within 2 seconds

Test 4: Government API Handshake

-   Send test ping to each of the 5 government APIs

-   Verify response received within expected time

-   Log result

If any synthetic test fails: Immediate alert raised as if it were a real
user-facing incident

**Capacity Planning**

Pre-Hajj Season Preparation (runs 60 days before Hajj):

-   Load test at 10x normal traffic volume

-   Identify and resolve bottlenecks before peak season

-   Verify auto-scaling works correctly at each tier

-   Government API rate limit negotiations with relevant ministries

-   Database query optimisation review

-   Redis cache warm-up strategy confirmed

-   CDN capacity confirmed with provider

-   On-call rota confirmed with all engineers

Load Testing Targets:

  -----------------------------------------------------------------------
  **Scenario**          **Target**
  --------------------- -------------------------------------------------
  Normal operations     10,000 concurrent users sustained

  Hajj peak             100,000 concurrent users for 30-minute burst

  Payment surge         500 transactions per second

  Search surge          2,000 search queries per second

  Permit issuance       1,000 permits per hour
  -----------------------------------------------------------------------

Post-Test Actions:

-   Any target not met: Engineering sprint to resolve before Hajj season
    opens

-   Results documented and signed off by CTO

-   Infrastructure costs reviewed and budget approved for peak capacity
