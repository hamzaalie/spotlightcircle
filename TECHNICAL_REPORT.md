# TECHNICAL REPORT

**Project:** Spotlight Circles  
**Description:** Professional Referral Network Platform  

**Prepared By:** Hamza Ali  
**Date:** March 30, 2026  
**Project Category:** Full-Stack SaaS Web Application  
**Document Focus:** Technical Architecture & Implementation 

---

## 1. Executive Summary

Spotlight Circles is a production-grade Software-as-a-Service (SaaS) web platform designed to help service-based professionals build, manage, and monetize their professional referral networks. The platform addresses a significant gap in the market: while professionals routinely exchange referrals through word-of-mouth, there is no dedicated digital infrastructure to organize, track, or grow these relationships.

The system was built using a modern, enterprise-grade technology stack centered on Next.js 14, PostgreSQL, Prisma ORM, and NextAuth.js, with integrations across Stripe (payments), OpenAI (AI), Resend (email), and Mapbox (mapping). It implements role-based access control, automated email workflows, AI-powered analytics, subscription billing, and a publicly accessible professional directory.

---

## 2. Problem Statement

Service professionals — including dentists, real estate agents, attorneys, financial advisors, and healthcare practitioners — depend on referrals as a primary source of new clients. Despite the critical importance of these referral relationships, there is no purpose-built tool to:

- Track which partners referred which clients
- Provide clients with a structured way to request referrals
- Analyze which partner relationships are generating the most business value
- Identify gaps in a professional's network
- Grow the network through tracked, automated invitations

Existing solutions (LinkedIn, spreadsheets, CRM platforms) either lack referral-specific workflows or are too complex and expensive for small professional practices. Spotlight Circles fills this specific niche.

---

## 3. Proposed Solution

Spotlight Circles provides each professional with:

1. **A personal referral page** — A public-facing URL (e.g. `spotlightcircles.com/r/hamza-ali`) where clients can browse the professional's trusted partners and request referrals.
2. **A partner management dashboard** — Where professionals invite, accept, and organize bidirectional partnerships.
3. **A referral tracking pipeline** — A structured status system to monitor every referral from submission to completion.
4. **AI-powered insights** — Automated predictions of future referral volume and suggestions for missing partner categories.
5. **Marketing tools** — QR code generation, downloadable posters, and social sharing links.
6. **A subscription billing layer** — Managed through Stripe for monetization.
7. **An admin control panel** — For platform-level user management, analytics, and operations.

---

## 4. System Architecture

### 4.1 Architectural Pattern

The application follows a **monolithic full-stack architecture** using the Next.js App Router, which combines server-side rendering (SSR), client-side interactivity, and API routes within a single deployment unit. This approach reduces operational complexity while maintaining the performance characteristics of server-rendered applications.

```
┌─────────────────────────────────────────┐
│           Next.js Application           │
│                                         │
│  ┌────────────┐    ┌──────────────────┐ │
│  │ App Router │    │   API Routes     │ │
│  │ (SSR + CSR)│    │ (/api/...)       │ │
│  └────────────┘    └──────────────────┘ │
│         │                  │            │
│         └────────┬─────────┘            │
│                  │                      │
│         ┌────────▼────────┐             │
│         │   Prisma ORM    │             │
│         └────────┬────────┘             │
│                  │                      │
└──────────────────┼──────────────────────┘
                   │
         ┌─────────▼──────────┐
         │  PostgreSQL (Neon) │
         └────────────────────┘
```

### 4.2 Directory Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # Backend API route handlers
│   │   ├── auth/          # Authentication endpoints
│   │   ├── partnerships/  # Partner management
│   │   ├── referrals/     # Referral CRUD
│   │   ├── stripe/        # Payment processing
│   │   ├── ai/            # OpenAI integrations
│   │   ├── admin/         # Admin-only operations
│   │   └── webhooks/      # External service webhooks
│   ├── dashboard/         # Authenticated user pages
│   ├── admin/             # Admin panel pages
│   ├── auth/              # Sign in / Sign up pages
│   ├── directory/         # Public professional directory
│   ├── r/[slug]/          # Public referral pages
│   ├── pricing/           # Pricing page
│   └── payment/           # Payment flow pages
├── components/            # Reusable React components
│   ├── ui/               # shadcn/ui base components
│   ├── dashboard/        # Dashboard-specific components
│   ├── public/           # Public-facing components
│   └── subscription/     # Billing components
├── lib/                   # Shared utilities
│   ├── prisma.ts         # Prisma client singleton
│   ├── auth.ts           # Authentication helpers
│   ├── email.ts          # Email sending utilities
│   ├── stripe.ts         # Stripe client and helpers
│   ├── validations.ts    # Zod validation schemas
│   └── utils.ts          # General utility functions
├── auth.ts               # NextAuth.js configuration
└── middleware.ts          # Route protection middleware
```

---

## 5. Database Design

The relational database schema consists of 15 models managed by Prisma ORM. The core entity relationships are illustrated below:

```
User ──────────────── Profile (1:1)
  │                      │
  │                   referralSlug (unique URL)
  │
  ├── Partnership ──── User (many-to-many via initiator/receiver)
  │
  ├── Referral ──────── FollowUp[] (1:many)
  │       (sender → receiver)
  │
  ├── Subscription (1:1, Stripe integration)
  │
  ├── UserAnalytics (1:1, AI predictions + stats)
  │
  ├── Ticket ──────── TicketMessage[] (support system)
  │
  ├── ReferralRequest (directory-sourced requests)
  │
  └── PrintOrder (Artelo print fulfillment)

Platform Models (not user-scoped):
  ├── EmailTemplate (customizable email content)
  ├── EmailLog (delivery tracking)
  ├── PlatformSettings (global config store)
  ├── WebhookEvent (idempotent webhook processing)
  ├── Category (profession taxonomy)
  ├── LinkClick (referral link analytics)
  └── Waitlist (pre-launch signups)
```

### Key Design Decisions

- **Bidirectional Partnerships** — Rather than a simple join table, partnerships are modeled with `initiatorId` and `receiverId` to preserve the directionality of the invitation, while both users can query "their" partnerships using an OR condition.
- **Cascade Deletes** — All user-owned data cascades on user deletion, ensuring referential integrity and GDPR compliance.
- **Soft Enum Statuses** — Referral, partnership, subscription, and ticket statuses are managed via Prisma enums, ensuring type safety from database to UI.
- **Analytics Denormalization** — `UserAnalytics` is a denormalized summary table updated periodically rather than computed on every request, improving dashboard load performance.

---

## 6. Technology Stack

| Layer | Technology | Version | Justification |
|---|---|---|---|
| Framework | Next.js | 14 | App Router for co-located SSR/CSR/API, built-in image optimization |
| Language | TypeScript | 5.5 | End-to-end type safety including DB queries via Prisma |
| Database | PostgreSQL (Neon) | Latest | Relational integrity, full-text search, Prisma compatibility |
| ORM | Prisma | 5.22 | Type-safe queries, automated migrations, Prisma Studio |
| Authentication | NextAuth.js | v5 | JWT, CSRF protection, extensible provider support |
| Payments | Stripe | 16.12 | Industry-standard, supports subscriptions + webhooks |
| Email | Resend | 4.0 | Transactional email with delivery tracking and webhooks |
| AI | OpenAI API | 4.56 | GPT-4 for bio generation and partner gap analysis |
| Maps | Mapbox GL | 3.6 | Interactive vector maps for the professional directory |
| Print | Artelo API | v1 | On-demand professional poster printing and fulfillment |
| UI Components | shadcn/ui + Radix | Latest | Accessible, unstyled primitives with consistent design tokens |
| Styling | Tailwind CSS | 3.4 | Utility-first CSS, consistent spacing and color system |
| Validation | Zod | 3.23 | Runtime schema validation on all API inputs |
| QR Codes | qrcode | 1.5 | Server and client-side QR image generation |
| PDF Export | jsPDF + html2canvas | Latest | Client-side canvas-to-PDF conversion for poster downloads |

---

## 7. Security Implementation

### 7.1 Authentication Security
- Passwords are hashed using **bcrypt with 12 salt rounds** before storage. Plain-text passwords are never written to the database.
- Sessions are managed as **signed JSON Web Tokens (JWT)** via NextAuth.js, preventing tampering.
- **CSRF protection** is built into every mutation through NextAuth's built-in token mechanism.
- Password reset tokens are time-limited and single-use, stored as hashed values.

### 7.2 Authorization
- **Role-Based Access Control (RBAC)** with two roles: `PROFESSIONAL` and `ADMIN`.
- The **Next.js middleware** (`src/middleware.ts`) intercepts every request and validates session before the page is served — unauthorized users are redirected at the edge, not the component level.
- Admin API routes perform a secondary server-side role check (`user.role === "ADMIN"`) independent of any UI-level access control.

### 7.3 Input Validation
- Every API route validates its request payload using a **Zod schema** before any business logic or database operation runs.
- Database access is exclusively through **Prisma's parameterized queries**, making SQL injection structurally impossible.

### 7.4 Secrets Management
- All API keys, database credentials, and webhook secrets are stored in `.env` and loaded at build/runtime. They are never embedded in client-side bundles.
- Stripe webhook events are verified using the **Stripe-Signature header** to prevent forged webhook payloads.

---

## 8. Key Feature Implementation Details

### 8.1 Public Referral Page (Server-Side Rendered)
The `/r/[slug]` route uses Next.js **server components** to fetch the professional's profile and their accepted partners directly from PostgreSQL at request time, ensuring the page is always current and fully indexable by search engines without a client-side data fetch.

### 8.2 AI Bio Generator
When a professional requests a bio, the API route constructs a prompt including their profession, sub-profession, services array, client base size, and years in business. This is submitted to the OpenAI Chat Completions API (GPT-4). The returned text is stored in `profile.generatedBio` and displayed alongside any manually written biography.

### 8.3 Stripe Subscription Flow
1. User selects a plan and clicks "Get Started"
2. API creates a Stripe Checkout Session with the monthly price + setup fee
3. User is redirected to Stripe's hosted payment page
4. On completion, Stripe fires a `checkout.session.completed` webhook
5. The webhook handler (`/api/webhooks/stripe`) verifies the signature, then creates or updates the `Subscription` record in PostgreSQL
6. The user is redirected to the payment success page

### 8.4 Smart Partner Gaps™
The algorithm fetches all of the user's accepted partners and extracts their professions. It then compares this set against a predefined taxonomy of high-value professional categories (legal, financial, medical, real estate, etc.). The difference between what the user has and what they are missing is stored in `UserAnalytics.missingCategories` and presented as actionable recommendations on the dashboard.

### 8.5 Webhook Idempotency
All incoming Stripe webhook events are stored in the `WebhookEvent` model before processing. If the same event is received twice (a common scenario in distributed systems), the second invocation finds the event already in `PROCESSED` status and returns early — preventing double-processing of payments or subscriptions.

---

## 9. API Design

All backend functionality is exposed through **RESTful API route handlers** in the `src/app/api/` directory. Key endpoint groups:

| Endpoint Group | Description |
|---|---|
| `POST /api/auth/signup` | Create a new user account |
| `GET/PUT /api/profile` | Fetch or update the authenticated user's profile |
| `POST /api/partnerships/invite` | Send a partner invitation email |
| `PUT /api/partnerships/[id]` | Accept or decline a partnership |
| `POST /api/partnerships/bulk-invite` | Batch invite multiple partners |
| `GET/POST /api/referrals` | List or create referrals |
| `PUT /api/referrals/[id]` | Update referral status |
| `POST /api/stripe/checkout` | Create a Stripe Checkout Session |
| `POST /api/stripe/portal` | Open the Stripe Customer Portal |
| `POST /api/webhooks/stripe` | Handle Stripe webhook events |
| `POST /api/ai/generate-bio` | Call OpenAI to generate a bio |
| `POST /api/ai/partner-gaps` | Compute missing partner categories |
| `GET /api/directory` | Search the professional directory |
| `POST /api/admin/import` | CSV bulk profile import |
| `GET /api/admin/users` | List all platform users |

---

## 10. Deployment Architecture

The application is currently configured for **local execution** for presentation and evaluation purposes. However, the architecture is designed to be fully cloud-native and production-ready.

The planned future deployment strategy targets **Vercel**, a serverless hosting platform optimized for Next.js. Each API route and page becomes an independent serverless function, allowing independent scaling per endpoint.

The database is hosted on **Neon** — a serverless PostgreSQL provider that supports connection pooling via a serverless proxy, solving the classic problem of too many simultaneous database connections in serverless environments.

```
Client (Browser)
      │
      ▼
   Vercel CDN (static assets, ISR cache)
      │
      ▼
   Vercel Serverless Functions (Next.js App Router)
      │
      ├──► Neon PostgreSQL (via Prisma + connection pool)
      ├──► Stripe API
      ├──► Resend API
      ├──► OpenAI API
      ├──► Mapbox API
      └──► Artelo API
```

---

## 11. Testing Strategy

The platform employs manual integration testing across all critical user flows:

- **Authentication flows** — Sign up, sign in, password reset, session expiry
- **Profile management** — Onboarding, photo upload, AI bio generation, profile editing
- **Partnership lifecycle** — Invite → email delivery → accept/decline → dashboard display
- **Referral pipeline** — Public page submission → email notifications → status updates → completion
- **Payment flow** — Plan selection → Stripe checkout → webhook processing → subscription activation
- **Admin operations** — CSV import, user management, category management
- **API validation** — Invalid inputs are rejected with appropriate HTTP 400 responses

---

## 12. Conclusion

Spotlight Circles demonstrates a complete, production-grade implementation of a modern SaaS application. It integrates multiple third-party services (Stripe, OpenAI, Resend, Mapbox, Artelo) through a unified Next.js application, enforces authentication and authorization at the infrastructure level, and delivers a polished user experience across marketing, dashboard, admin, and public-facing surfaces.

The architecture choices — server-side rendering for public pages, serverless deployment, hosted payment and authentication providers — reflect industry-standard decision-making for a scalable, maintainable SaaS product.

---

*Report prepared for Spotlight Circles project evaluation.*  
*All source code is original work by the author.*
