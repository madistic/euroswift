# PROJECT ARCHITECTURE – EUROSWIFT

## 1. Overview

**EUROSWIFT – Auto Services Mobile** is a unified digital platform built on **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Supabase** (PostgreSQL, Auth, Storage, RLS, RPC Functions).

It comprises two strictly separated systems sharing a single Supabase backend:
1. **Public-Facing Website** (`/` and public subroutes): Server-side rendered (SSR) / statically generated (SSG/ISR) SEO-critical pages, public contact/enquiry/assistance request forms, and zero exposure of private business data.
2. **Private Admin & Business Management Panel** (`/admin/*`): Authenticated, role-based operational system for inventory, warehouse, service vehicles, stock transfers, service orders, customers, purchases, reports, users, and settings.

---

## 2. Technology Stack & Dependencies

- **Framework**: Next.js (App Router) with React & TypeScript
- **Styling**: Tailwind CSS with EuroSwift brand tokens:
  - Primary Navy: `#101F38`
  - Secondary Blue: `#1479D1`
  - Accent Orange: `#F49A17`
  - White: `#FFFFFF`
- **Icons**: `lucide-react`
- **Backend & Database**: `@supabase/supabase-js`, `@supabase/ssr`
- **Validation**: `zod` (shared client & server schemas)
- **Reporting & Exports**:
  - Excel: `xlsx` (or `exceljs`)
  - PDF: `jspdf` + `jspdf-autotable`
  - Charts: `recharts` (client-rendered charts fed by server/RPC aggregated data)

---

## 3. Proposed Folder Structure

```text
m:\For Other\fehed\Clients\N13_EUROSWIFT\
├── PROJECT_TRACKER.md
├── PROJECT_ARCHITECTURE.md
├── DATABASE_SCHEMA.md
├── DEVELOPMENT_LOG.md
├── .env.example
├── next.config.ts
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── public/
│   └── images/                     # Authentic automotive & roadside assistance assets
├── supabase/
│   └── migrations/                 # SQL migrations: tables, indexes, RLS, RPC functions
└── src/
    ├── middleware.ts               # Session refresh, /admin/* auth guard, X-Robots-Tag noindex
    ├── app/
    │   ├── layout.tsx              # Root layout, fonts, global metadata defaults
    │   ├── globals.css
    │   ├── not-found.tsx           # Custom SEO-friendly 404 page
    │   ├── robots.ts               # Disallows /admin, /api, /login, etc.
    │   ├── sitemap.ts              # Public indexable URLs ONLY
    │   ├── (public)/               # Public Website Route Group
    │   │   ├── layout.tsx          # Public Header, Footer, Call/WhatsApp CTAs (from business_settings)
    │   │   ├── page.tsx            # Home Page
    │   │   ├── about/page.tsx      # About Us
    │   │   ├── services/
    │   │   │   ├── page.tsx        # Services Overview
    │   │   │   └── [slug]/page.tsx # battery-replacement, tyre-change, jump-start-assistance, emergency-fuel-delivery, locked-car-access-support
    │   │   ├── battery-solutions/page.tsx
    │   │   ├── coverage/
    │   │   │   ├── dubai/page.tsx
    │   │   │   └── sharjah/page.tsx
    │   │   ├── how-it-works/page.tsx
    │   │   ├── contact/page.tsx
    │   │   └── request-assistance/page.tsx
    │   ├── admin/                  # Private Admin Panel (noindex, auth-protected)
    │   │   ├── login/page.tsx
    │   │   ├── layout.tsx          # Sidebar, Topbar, Role/Profile display, Notifications
    │   │   ├── dashboard/page.tsx
    │   │   ├── inventory/page.tsx
    │   │   ├── warehouse/page.tsx
    │   │   ├── vehicles/
    │   │   │   ├── page.tsx
    │   │   │   └── [id]/page.tsx
    │   │   ├── transfers/page.tsx
    │   │   ├── services/
    │   │   │   ├── page.tsx
    │   │   │   └── [id]/page.tsx
    │   │   ├── customers/
    │   │   │   ├── page.tsx
    │   │   │   └── [id]/page.tsx
    │   │   ├── purchases/page.tsx
    │   │   ├── reports/page.tsx
    │   │   ├── users/page.tsx
    │   │   └── settings/page.tsx
    │   └── api/
    │       ├── public/
    │       │   ├── assistance/route.ts    # Rate-limited public assistance request submission
    │       │   ├── battery-enquiry/route.ts
    │       │   └── contact/route.ts
    │       └── admin/
    │           └── users/route.ts         # Admin-only user creation/role management
    ├── components/
    │   ├── ui/                     # Reusable primitives (Button, Input, Select, Modal, Table, Badge, Skeleton)
    │   ├── public/                 # Hero, ServiceCards, BatteryTechSection, AssistanceForm, StructuredData, Breadcrumbs
    │   └── admin/                  # Sidebar, Topbar, StatCards, Charts, DataTable, ExportButtons
    ├── lib/
    │   ├── supabase/
    │   │   ├── client.ts           # Browser Supabase client (anon key)
    │   │   ├── server.ts           # Server Component / Server Action Supabase client (cookies)
    │   │   └── admin.ts            # Service-role client (server-only, never imported in client code)
    │   ├── auth/
    │   │   └── permissions.ts      # Role checks & route/action guards
    │   ├── validators/             # Zod schemas for public forms & admin operations
    │   ├── seo/                    # Metadata helpers, JSON-LD builders
    │   ├── rate-limit.ts           # Rate limiter for public endpoints
    │   └── export/                 # Excel & PDF report generators
    └── types/
        └── database.ts             # TypeScript types matching Supabase schema
```

---

## 4. Public Website Route Structure

| Route | Purpose | Rendering |
| :--- | :--- | :--- |
| `/` | Home Page (Hero, Why Choose, Services, Battery Tech, Coverage, How It Works, Contact CTA) | SSR / ISR |
| `/about` | About Us ("Driving Convenience. Delivering Confidence.") | Static / ISR |
| `/services` | Services Overview | Static / ISR |
| `/services/battery-replacement` | Battery Replacement detail page | Static / ISR |
| `/services/tyre-change` | Tyre Change detail page | Static / ISR |
| `/services/jump-start-assistance` | Jump Start Assistance detail page | Static / ISR |
| `/services/emergency-fuel-delivery` | Emergency Fuel Delivery detail page | Static / ISR |
| `/services/locked-car-access-support` | Locked Car Access Support detail page | Static / ISR |
| `/battery-solutions` | SMF, AGM, EFB info + configured brands + Battery Enquiry Form | SSR |
| `/coverage/dubai` | Dubai Mobile Roadside Assistance coverage | Static / ISR |
| `/coverage/sharjah` | Sharjah Mobile Roadside Assistance coverage | Static / ISR |
| `/how-it-works` | 5-step service workflow | Static / ISR |
| `/contact` | Official contact info (from settings) + Contact Form | SSR |
| `/request-assistance` | Full Assistance Request Form (with conditional battery fields) | SSR |

---

## 5. Admin Panel Route Structure

| Route | Purpose | Allowed Roles |
| :--- | :--- | :--- |
| `/admin/login` | Admin & Staff Sign-In | Unauthenticated |
| `/admin/dashboard` | KPIs, charts, date-range filters | Admin, Warehouse Manager, Technician (scoped) |
| `/admin/inventory` | Battery products & location stock overview | Admin, Warehouse Manager (cost hidden from Tech) |
| `/admin/warehouse` | Central warehouse stock, incoming, damaged, ledger | Admin, Warehouse Manager |
| `/admin/vehicles` | Service vehicles, technician assignment, vehicle stock | Admin, Warehouse Manager, Technician (own) |
| `/admin/transfers` | Atomic Warehouse → Vehicle stock transfers | Admin, Warehouse Manager |
| `/admin/services` | Service orders, dispatch, status updates, battery installation | Admin, Technician (assigned) |
| `/admin/customers` | Centralized customer profiles, vehicles, service/warranty history | Admin |
| `/admin/purchases` | Suppliers, purchase orders, receiving to warehouse | Admin, Warehouse Manager (receive) |
| `/admin/reports` | Inventory, Sales, Operational, Purchase reports + Excel/PDF export | Admin, Warehouse Manager (stock only) |
| `/admin/users` | Staff accounts & role assignment | Admin only |
| `/admin/settings` | Business settings, contact info, brands, service types, warranty | Admin only |

---

## 6. Authentication & Permission Strategy

1. **Supabase Auth** (`email` + `password`) with HTTP-only cookie sessions via `@supabase/ssr`.
2. **Middleware Protection**: All `/admin/*` routes (except `/admin/login`) verify an active session and redirect unauthenticated requests to `/admin/login`. All `/admin/*` responses include `X-Robots-Tag: noindex, nofollow`.
3. **Database-Level RBAC**:
   - Roles (`admin`, `warehouse_manager`, `technician`) stored in `roles` and linked via `profiles.role_id`.
   - Helper SQL function `public.current_user_role()` (`SECURITY DEFINER`) used in **Row Level Security (RLS)** policies on every table.
   - Client-submitted user IDs or roles are **never** trusted.
   - **Admin**: Full access across all tables and actions.
   - **Warehouse Manager**: Access to warehouse, operational inventory fields, stock transfers, purchase receiving, and stock reports; blocked from financial/sales/user/settings tables.
   - **Technician**: Scoped via RLS to only their assigned `service_orders`, their assigned `service_vehicles`, their own vehicle's stock balance/movements, and battery installation RPC on their assigned orders. Blocked from purchase prices, financial reports, user management, settings, and other technicians' data.
4. **Public Submissions**:
   - Public users cannot read internal tables (`service_orders`, `customers`, `purchases`, `stock_movements`, etc.).
   - Public forms (`request-assistance`, `battery-enquiry`, `contact`) submit to rate-limited Next.js Route Handlers (`/api/public/*`), which validate input with `zod` and use a controlled server-side `SECURITY DEFINER` RPC / service-role call to create/match the customer (by phone) and insert the request with `Pending` status, returning only the generated request reference number.

---

## 7. Inventory Transaction Strategy (Stock Ledger)

1. **Separation of Product & Stock**: `battery_products` stores product definitions (brand, type, Ah, model, SKU, prices, warranty, status) and **never** holds a manually editable quantity column.
2. **Ledger Table (`stock_movements`)**: Every stock change is an immutable row with `movement_type`:
   - `PURCHASE_RECEIVED`
   - `WAREHOUSE_TO_VEHICLE`
   - `BATTERY_INSTALLED`
   - `DAMAGED`
   - `STOCK_ADJUSTMENT`
   - `RETURN`
   - `REVERSAL`
3. **Location Balances (`inventory_balances`)**: Synchronized atomically inside PostgreSQL transactional RPC functions (`SECURITY DEFINER`) using row-level locks (`SELECT ... FOR UPDATE`) and `CHECK (quantity >= 0)` constraints.
4. **Idempotency & Anti-Double-Deduction**:
   - `purchases`: Receiving a purchase checks `status != 'received'` under row lock before crediting warehouse stock.
   - `stock_transfers`: Atomic RPC deducts warehouse and credits destination vehicle in a single transaction, rejecting if `available < requested`.
   - `battery_installations`: Linked with a unique constraint / idempotency check per `(service_order_id, battery_product_id)` or installation record so repeated clicks/retries never deduct vehicle stock twice. Only valid for battery services and never triggered by cancellations. Reversals create an explicit `REVERSAL` movement.

---

## 8. SEO Implementation Strategy

- **Server-Side Rendering / Static Generation**: All public pages render complete HTML on the server.
- **Metadata API**: Unique `title`, `description`, `alternates.canonical`, `openGraph`, and `twitter` metadata per page.
- **Structured Data (JSON-LD)**: `AutomotiveBusiness` / `LocalBusiness`, `Organization`, `WebSite`, `Service`, `BreadcrumbList`, and `FAQPage` (on service pages with FAQs) using only verified/configured business data.
- **Sitemap (`src/app/sitemap.ts`)**: Generates XML sitemap containing **only** public indexable routes. Zero `/admin`, `/api`, or auth routes.
- **Robots (`src/app/robots.ts`)**: Explicitly disallows `/admin/`, `/api/`, `/login`.
- **Noindex**: Admin & login layouts/middleware set `robots: { index: false, follow: false }` and `X-Robots-Tag: noindex, nofollow`.

---

## 9. Initial Pending Configurations

The following business-specific details are not provided in the prompt and will be configurable in `business_settings` / `.env` rather than invented:
1. Supabase Project URL, Anon Key, and Service Role Key (`.env.local`)
2. Production Site URL (for canonical URLs, Open Graph, and `sitemap.xml`)
3. Official Business Phone Number
4. Official WhatsApp Number
5. Official Business Email Address
6. Business Logo asset
7. Initial Battery Brands list (e.g., configured by admin)
8. Warranty terms & duration defaults
9. Service pricing / callout fee structure (if applicable)
