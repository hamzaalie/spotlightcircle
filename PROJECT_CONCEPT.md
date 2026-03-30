# Spotlight Circles — Complete Project Concept & Feature Reference

---

## What Is Spotlight Circles?

**Spotlight Circles** is a full-stack SaaS platform for service-based professionals to build, manage, and grow a structured referral network. It removes the chaos of informal, word-of-mouth referral tracking and replaces it with a beautifully designed, automated system — complete with AI assistance, subscription payments, QR codes, and a live public directory.

The name comes from the idea that every professional sits at the **center of a circle** of trusted partners. The stronger that circle, the more business flows through it — in both directions. Spotlight Circles makes that circle visible, organized, and powerful.

---

## The Problem

Service professionals — dentists, realtors, attorneys, accountants, therapists, financial advisors — rely on referrals for most of their best clients. But there is no dedicated tool to manage this:

- Referrals are tracked in emails, texts, or mental notes
- There is no shared system between partners
- No client can easily "browse" a trusted professional's network
- Professionals cannot see which partner relationships are actually producing business
- Growing the network requires manual, time-consuming outreach

**Spotlight Circles solves all of this.**

---

## How It Works (End-to-End Flow)

1. A professional signs up, pays a one-time setup fee, and subscribes to a plan.
2. They complete their profile (photo, bio, services, location, specialty).
3. They invite trusted colleagues to be partners via email.
4. Each accepted partner is linked bidirectionally in the database.
5. The professional shares their unique referral link or QR code with clients.
6. A client visits the link, browses their circle, selects a partner, and submits a referral.
7. All parties receive email notifications. The professional and their partner track the referral in their dashboards.
8. AI surfaces insights about predicted referral volume and gaps in the network.
9. An admin team manages users, billing, and platform health via a separate admin panel.

---

## Complete Functionality Reference

---

### 🔐 Authentication System

- **Email/Password Sign Up** — New users register with their email and a securely hashed password (bcrypt, 12 rounds).
- **Sign In** — Session-based login using NextAuth.js v5 with JWT tokens.
- **Password Reset** — Users can request a password reset email containing a time-limited token; they reset via a dedicated page.
- **Session Persistence** — Sessions survive browser refresh; the middleware protects all private routes automatically.
- **Role-Based Access Control** — Every user is assigned a role: `PROFESSIONAL` or `ADMIN`. Admins access a completely separate panel. Non-admins are locked out of admin routes.
- **Unauthorized Page** — A dedicated `/unauthorized` page is shown if a user attempts to access restricted content.

---

### 👤 Professional Profile

- **Onboarding Flow** — A multi-step form that guides new users through: personal info → photo upload → profession & services → location → biography.
- **Profile Photo** — Users upload a profile photo that appears on their public referral page, directory listing, and partner cards.
- **Banner Image** — A customizable banner/cover photo for the professional's profile.
- **AI Bio Generator** — Using the OpenAI API, the platform writes a polished professional biography based on the user's profession, services, and client base size. Stored separately as `generatedBio` alongside any manually written `biography`.
- **Profession & Specialty** — Users select their profession (e.g. "Dentist") and optionally a sub-profession/specialty (e.g. "Periodontist").
- **Services Array** — Users list their specific services (e.g. "Teeth Whitening", "Root Canals") which appear on their public profile.
- **Location Fields** — City, state, street address, ZIP code, latitude, and longitude (auto-geocoded from ZIP).
- **Website & Phone** — Optional contact fields displayed on the public profile.
- **Referral Slug** — A unique, URL-safe slug auto-generated from the user's name (e.g. `hamza-ali-abc1`). Used in the public referral link.
- **QR Code URL** — A QR code is generated and stored for each profile's referral link.
- **Link Click Counter** — The `linkClicks` field tracks how many times the referral link has been visited.
- **Edit Profile Page** — A dedicated page where professionals can update any profile field at any time.
- **My Profile Preview** — Professionals can view exactly how their public profile appears to clients.

---

### 🤝 Partner Management

- **Send Invitation (Simple)** — Enter a partner's first name, last name, and email. A personalized invitation email is sent with a custom subject and message.
- **Send Invitation (Existing User)** — If a user with the given email already exists on the platform, a partnership request is created directly without needing the signup flow.
- **Bulk Partner Invite** — Upload or paste multiple partner emails at once to send batch invitations.
- **Accept Partnership** — The invited professional receives an email with an accept link. On acceptance, both users are linked as bidirectional partners.
- **Decline Partnership** — Partners can decline an invitation without it affecting other relationships.
- **Partnership Statuses** — Every partnership has one of three states: `PENDING`, `ACCEPTED`, or `DECLINED`.
- **Partner List Dashboard** — A full list of partners with their photo, name, profession, city, and status badge.
- **Partner Detail View** — Click any partner to see their full profile details and contact info.
- **Partnership Metadata** — Optional category tag (e.g. "Real Estate") and notes can be added to each partnership.
- **Partner Count Analytics** — Total partners, active partners, and pending invitations are tracked in `UserAnalytics`.

---

### 📨 Client Referral System

- **Public Referral Page (`/r/[slug]`)** — A server-side rendered public page for every professional. Clients see the professional's photo, name, bio, services, and a visual grid of all their accepted partners.
- **Partner Selection** — Clients select one or more partners from the grid. Each partner card shows their photo, name, profession, and city.
- **Referral Submission Form** — The client fills in their name, email, phone number, and optional message, then submits.
- **Multi-Partner Referrals** — A single form submission can create referrals to multiple partners simultaneously.
- **Referral Email to Professional** — The professional who owns the link is notified of the new referral.
- **Referral Email to Partner** — Each selected partner receives a referral notification with the client's details.
- **Referral Confirmation to Client** — The client receives a confirmation email.
- **Link Click Tracking** — Every visit to the public referral page is counted and attributed to the profile.
- **Conversion Tracking** — Whether a referral click resulted in a submitted referral is tracked per `LinkClick`.

---

### 📋 Referral Tracking Dashboard

- **Referrals Received (Inbox)** — A view of all referrals sent to the professional by their partners. Displays client name, referring professional, date, and current status.
- **Referrals Sent (Outbox)** — All referrals the professional has sent to their partners. Read-only view for the sender.
- **Referral Status Pipeline** — Status can be updated through: `NEW → CONTACTED → IN_PROGRESS → COMPLETED` or `LOST`.
- **Referral Detail Page** — Full details of an individual referral including client info, sender, receiver, and full history.
- **Status Update Notification** — When a partner updates the referral status, the original sender receives an email notification.
- **Follow-Up Tracking** — Each referral can have automated or manual follow-up entries logged under it (type, message, timestamp, recipient email).
- **Referral Filters** — Filter the list by status, date range, or search by client name.
- **Completion Tracking** — Completed referrals and conversion rate are stored in `UserAnalytics`.

---

### 🤖 AI Features

- **AI Bio Generator** — Calls the OpenAI API with the user's profession, services, client base size, and years in business to produce a professional bio.
- **Client Forecasting** — An algorithm that predicts how many referrals the user is likely to receive next month, factoring in total partners, engagement rate, and acceptance rate. Stored as `predictedMonthlyReferrals`.
- **Smart Partner Gaps™** — Analyzes the user's current set of partner professions and compares them against a curated list of high-value professional categories. Returns a list of missing categories (e.g. "You have no Financial Advisor in your circle"). Stored as `missingCategories`.
- **AI Follow-Up Drafts** — Suggests draft messages for following up on stale referrals.

---

### 📣 Marketing Hub

- **Referral Link Display** — Shows the full referral URL (e.g. `https://spotlightcircles.com/r/hamza-ali`). Includes a one-click copy button.
- **QR Code Generator** — Produces a downloadable QR code image pointing to the referral link. Uses the `qrcode` library.
- **QR Code Download** — Exports the code as a PNG file for use on business cards, posters, and signage.
- **Social Sharing** — Pre-filled share links for LinkedIn, Facebook, Twitter/X, and Instagram.

---

### 🖼️ Poster Generator

- **Template Selection** — Multiple visual poster templates for professional marketing materials.
- **Dynamic Data Population** — The poster automatically pulls in the user's name, profession, photo, QR code, and tagline.
- **Color Customization** — Users can customize the color scheme of their poster.
- **Live Preview** — See the poster rendered in real time before downloading.
- **PDF Export** — Uses `html2canvas` and `jsPDF` to convert the poster to a high-resolution PDF download (`spotlight-circles-poster.pdf`).

---

### 🖨️ Print Orders (Artelo Integration)

- **Physical Poster Orders** — Professionals can order professionally printed and framed posters directly from the platform.
- **Size Selection** — Multiple poster sizes available (e.g. `18x24`, `24x36`).
- **Frame Style & Material** — Choose frame style (black metal, natural wood, none) and print material (matte, glossy).
- **Quantity Selection** — Order multiple copies.
- **Artelo API Integration** — Order data is sent to the Artelo print fulfillment API. The platform stores the Artelo order ID and tracks status.
- **Payment via Stripe** — Print orders are charged using a Stripe Payment Intent.
- **Shipping Information** — Full shipping address is collected and stored per order.
- **Order Status Tracking** — Each order progresses through: `PENDING → PROCESSING → IN_PRODUCTION → SHIPPED → DELIVERED`.
- **Order History** — Users can see all past print orders from their dashboard.

---

### 🗺️ Public Directory

- **Searchable Listing** — Any visitor can search the entire platform's professional database by profession and/or ZIP code.
- **Radius Filter** — Filter results within 5, 10, 25, or 50 miles of a ZIP code using geolocation distance calculation.
- **Interactive Map** — An embedded Mapbox map shows pins for each matching professional. Clicking a pin opens a profile popup.
- **Professional Cards** — Each result displays the professional's photo, name, profession, sub-profession, city, and a "Request Introduction" button.
- **Directory Profile View** — A richer profile view including services, bio, partner count, and contact details.
- **Referral Request via Directory** — Clients browsing the directory can submit a referral request through the professional's public page.

---

### 💳 Subscription & Payments

- **Stripe Checkout** — When a professional selects a plan, they are redirected to Stripe's hosted checkout page.
- **One-Time Setup Fee** — A $9.95 fee is charged once on initial signup.
- **Monthly Plan** — $9.95/month recurring subscription.
- **Annual Plan** — $99.95/year recurring subscription (saves ~$19.45 vs monthly).
- **Payment Success Page** — A dedicated page shown after successful payment confirming the subscription.
- **Payment Cancel Page** — If a user abandons checkout, they are returned to this page safely.
- **Stripe Customer Portal** — Professionals can manage their payment methods, view invoice history, update billing info, and cancel their subscription through Stripe's hosted portal.
- **Subscription Cancellation** — Stripe webhook events update the subscription model status to `CANCELED`.
- **Webhook Handler** — Processes Stripe webhook events: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.payment_succeeded`, `invoice.payment_failed`.
- **Subscription Status Tracking** — Statuses: `ACTIVE`, `TRIALING`, `PAST_DUE`, `CANCELED`, `INCOMPLETE`.

---

### 📊 User Analytics Dashboard

- **Total Referrals Given** — Lifetime count of referrals this professional sent to partners.
- **Total Referrals Received** — Lifetime count of referrals received from partners.
- **Completed Referrals** — How many referrals were marked as `COMPLETED`.
- **Conversion Rate** — Percentage of referrals that became completed clients.
- **Acceptance Rate** — What percentage of partnership invitations sent were accepted.
- **Referrals by Month** — A time-series chart of referral volume over the past 12 months.
- **Top Partners** — Which partners are sending the most referrals.
- **Partner Growth** — Timeline of when partnerships were established.
- **Geographic Distribution** — Map view of where the professional's partners are located.
- **Predicted Monthly Referrals** — AI-calculated forecast stored in `UserAnalytics`.
- **Smart Partner Gaps™** — Dashboard card showing which professional types are missing from the circle.

---

### 📧 Email Notifications

- **Partner Invitation Email** — Sent to any professional invited to join a circle. Includes a personalized message and a signup/accept link.
- **Partnership Accepted Email** — Both parties are notified when a partnership is accepted.
- **New Referral Notification** — Sent to the professional and the partner when a client submits a referral.
- **Referral Status Update Email** — Sent to the referral sender when the receiver updates the status.
- **Client Confirmation Email** — Sent to the client confirming their referral was received.
- **Password Reset Email** — Sent when a user requests a password reset; includes a time-limited token link.
- **Follow-Up Reminder Email** — Automated reminders for referrals that have stayed in `NEW` or `CONTACTED` status for more than 7 days.
- **Email Log** — Every outgoing email is recorded in the `EmailLog` database model with full status tracking: `PENDING`, `SENT`, `DELIVERED`, `BOUNCED`, `COMPLAINED`, `FAILED`.

---

### 🛡️ Admin Dashboard

#### Overview Panel
- Total registered users, active subscriptions, total referrals, and platform-wide conversion rate.
- Monthly revenue (MRR) and annual recurring revenue (ARR) calculated from subscription data.
- New user signups over time (chart).
- Recent activity feed.

#### User Management (`/admin/users`)
- Full list of all users with email, role, subscription status, join date, and "Imported" flag.
- Search and filter by name, email, role, or subscription status.
- View any user's complete profile details.
- Change user role (promote to ADMIN, demote to PROFESSIONAL).
- Suspend or reinstate accounts.
- Delete user accounts (cascades to all related data).
- Reset a user's password.

#### CSV Import (`/admin/import`)
- Upload a CSV file containing professional profiles.
- System maps CSV columns to database fields for bulk profile creation.
- Imported users are flagged with `isImported: true`.
- Existing users matched by email are updated rather than duplicated.
- Import report shows successes, skipped rows, and errors.

#### Referrals Oversight (`/admin/referrals`)
- View all referrals across the platform (not just one user's).
- Filter by status, date, professional, or partner.
- Manual status override capability.

#### Payments Dashboard (`/admin/payments`)
- List of all subscription records with Stripe IDs, plan type, status, and period end dates.
- MRR and ARR calculation.
- Revenue breakdown by plan type.

#### Profession Categories (`/admin/categories`)
- Create, edit, reorder, and deactivate profession categories.
- Categories appear in the profession dropdown during onboarding.
- `order` field controls the sorting in the dropdown.

#### Platform Settings (`/admin/settings`)
- Key-value store for global platform configuration (e.g. feature flags, pricing copy, etc.).
- Managed through a simple admin interface.

#### Email Templates (`/admin/email-templates` & dashboard `/email-templates`)
- CRUD editor for all outgoing email templates.
- Supports template variables like `{{firstName}}`, `{{link}}`, etc.
- Preview with sample data before publishing.
- Send a test email directly from the editor.

#### Email Logs (`/admin/email-logs` & dashboard `/email-logs`)
- Full audit trail of every email sent by the platform.
- Status tracking: sent, delivered, bounced, complained, failed.
- Timestamps for every status transition.
- Error messages logged for failures.

#### Waitlist Management (`/admin/waitlist`)
- Pre-launch email capture list.
- Shows email, source (e.g. "landing-page"), date, and whether the person has since converted to a full account.

#### Geocode Tool (`/admin/geocode`)
- An admin utility to geocode ZIP codes into latitude/longitude coordinates.
- Used to populate missing geolocation data on existing profiles.

#### Support Tickets (`/admin/support` & dashboard `/support`)
- Users can submit a support ticket from their dashboard with a subject, category, and message.
- Categories: Technical, Billing, Feature Request, Other.
- Priority levels: LOW, NORMAL, HIGH, URGENT.
- Admins view all tickets, assign priority, and reply through the `TicketMessage` thread model.
- Ticket statuses: `OPEN → IN_PROGRESS → RESOLVED → CLOSED`.
- Attachments: Support for file URLs attached to messages.

---

### 🌐 Public Pages

- **Landing Page (`/`)** — The main marketing homepage with hero section, features, testimonials, pricing preview, and CTA.
- **How It Works (`/how-it-works`)** — Step-by-step visual explainer of the platform workflow.
- **Pricing Page (`/pricing`)** — Full pricing card comparison of monthly vs. annual plans including feature lists, setup fee callout, and subscription CTA.
- **About Page (`/about`)** — Company background, mission, and team information.
- **FAQ Page (`/faq`)** — Frequently asked questions covering pricing, referrals, privacy, and the network.
- **Contact Page (`/contact`)** — A contact form for visitors and prospective users.
- **Privacy Policy (`/privacy`)** — Legal privacy policy page.
- **Terms of Service (`/terms`)** — Legal terms and conditions page.
- **Waitlist/Invite Page (`/invite`)** — For pre-launch users to claim their spot or be invited by an existing member.

---

### 📬 Referral Request System

- **Request via Partner Link** — On the public page (`/p/[slug]`), visitors can submit a structured request asking to be referred to a specific professional.
- **Request Status Flow** — `PENDING → FORWARDED → ACCEPTED → DECLINED → EXPIRED`.
- **Forwarding** — The profile owner can forward the request, which generates a full `Referral` record.
- **Referral Request Dashboard** — Professionals manage incoming referral requests under their dashboard.

---

### ⚙️ Settings

- **Account Settings** — Change email, update password.
- **Notification Preferences** — Toggle which email notifications the user receives.
- **Billing Settings** — A button that redirects to the Stripe Customer Portal for billing management.
- **Referral Slug** — Option to customize the referral link slug.

---

### 🔒 Security

- **bcrypt Password Hashing** — All passwords are hashed with 12 salt rounds before storage. Plain-text passwords are never stored.
- **JWT Sessions** — Session tokens are signed, preventing tampering.
- **CSRF Protection** — Built into NextAuth.js.
- **Input Validation** — All API routes validate incoming data using Zod schemas before any database operation.
- **Route Middleware** — Next.js middleware checks authentication on every protected route before the page loads.
- **Environment Variables** — All secrets (DB URL, API keys, Stripe keys) are stored exclusively in `.env` and never exposed to the client.
- **Role Enforcement** — Admin endpoints check `user.role === ADMIN` at the API level, not just the UI level.

---

## Technology Stack (Complete)

| Layer | Technology | Purpose |
|---|---|---|
| Framework | Next.js 14 (App Router) | Full-stack React framework with SSR, API routes, middleware |
| Language | TypeScript | Type safety across the entire codebase |
| Database | PostgreSQL (Neon cloud) | Relational data store |
| ORM | Prisma | Type-safe database queries and migrations |
| Auth | NextAuth.js v5 | Session management, JWT, CSRF protection |
| Payments | Stripe | Subscriptions, checkout, webhooks, customer portal |
| Email | Resend | Transactional email delivery |
| AI | OpenAI API (GPT-4) | Bio generation, partner gap suggestions |
| Maps | Mapbox GL | Interactive directory map |
| Print | Artelo API | Physical poster print fulfillment |
| UI | Tailwind CSS + shadcn/ui | Design system and components |
| QR Codes | `qrcode` library | QR code image generation |
| PDF Export | `jsPDF` + `html2canvas` | Poster PDF download |
| Validation | Zod | Schema validation on all API inputs |
| Deployment | Vercel | Serverless hosting, auto-scaling |

---

*Built as a complete, production-ready SaaS product. Every layer — from authentication and payments to AI features and print fulfillment — is fully implemented.*
