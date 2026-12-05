# Pro Realtors Academy — Web Application (Public Portfolio Edition)

A production real estate training website built with React, TypeScript, Vite, and Tailwind CSS for **Pro Realtors Academy**, a TVEC-registered real estate education provider in Sri Lanka.

- **Live Website:** [www.prorealtorsacademy.com](https://www.prorealtorsacademy.com/)
- **Repository Scope:** This is a **sanitized public portfolio edition** created from the live business application. The original production repository, Git history, live backend credentials, serverless function source, database migrations, private invite/payment links, and copyrighted academy media remain private to protect business operations.

---

## 1. Project Purpose & Problem Solved

Pro Realtors Academy needed a unified public web platform to:
- Present government-approved (TVEC) course details, module curricula, lecturer profiles, FAQs, and policies in both English and Sinhala.
- Capture webinar registrations across three distinct funnels (English intro webinar and two Sinhala webinar cohorts) with real-time seat availability feedback and instant handoff to webinar WhatsApp groups.
- Publish SEO-optimized educational blog articles and embedded podcast episodes without requiring a heavy CMS.
- Maintain fast mobile performance across image-heavy course galleries and landing pages.

---

## 2. Key Features

- **Code-Split Multi-Page SPA:** All route screens load on demand via `React.lazy` and `Suspense` ([`src/App.tsx`](src/App.tsx)), keeping initial bundle payloads small.
- **Three Webinar Registration Flows:** Dedicated English (`/webinar`) and Sinhala (`/webinars1`, `/webinars2`) registration pages with countdown timers, client-side validation, seat-counter display, and post-registration handoff.
- **Structured SEO & Metadata Architecture:** Centralized SEO policy ([`src/utils/seoPolicy.ts`](src/utils/seoPolicy.ts)), JSON-LD schema generation ([`src/utils/structuredData.ts`](src/utils/structuredData.ts)), `react-helmet-async` route metadata with `data-rh` static fallback replacement, `noindex` protection on payment/missing routes, and automated Bun tests ([`tests/seoPolicy.test.ts`](tests/seoPolicy.test.ts)).
- **Build-Time Image Optimization:** Uses `vite-imagetools` to generate responsive WebP thumbnails for grids and blog covers while preserving full-resolution assets for lightbox modals.
- **Static Editorial Blog & Podcasts:** Markdown-free structured content archive ([`src/data/blogPosts.ts`](src/data/blogPosts.ts)) with shared image resolution ([`src/data/blogImages.ts`](src/data/blogImages.ts)) so rendered covers and JSON-LD structured data stay synchronized.
- **Portfolio Demo Mode:** Includes a self-contained local mock backend adapter ([`src/integrations/supabase/client.ts`](src/integrations/supabase/client.ts)) so reviewers can run the app locally and test webinar form validation and seat-counter updates without needing production credentials.

---

## 3. Technology Stack

| Layer | Technologies |
| --- | --- |
| **Core Framework** | React 18, TypeScript 5, React Router 6 |
| **Build & Bundling** | Vite 5, `@vitejs/plugin-react-swc`, `vite-imagetools` |
| **Styling & UI** | Tailwind CSS 3, shadcn/ui, Radix UI primitives, Lucide React, Framer Motion |
| **SEO & Metadata** | `react-helmet-async`, JSON-LD structured data, static `sitemap.xml` & `robots.txt` |
| **Testing & Quality** | Bun test runner (`bun test`), ESLint 9, `typescript-eslint` |
| **Production Backend *(excluded from public repo)*** | Managed PostgreSQL (RLS + atomic PL/pgSQL RPC), Deno/TypeScript serverless registration proxy, Make.com automation webhooks, external PayHere checkout |

---

## 4. System Architecture

The diagram below illustrates the **production architecture** alongside how this **public portfolio edition** isolates the frontend using a local mock adapter:

```mermaid
flowchart TD
    Visitor[Visitor Browser] --> SPA[React 18 + Vite SPA]
    SPA --> SEO[react-helmet-async + JSON-LD]
    SPA --> Static[Static Pages, Blog & Optimized Assets]

    subgraph Portfolio["Public Portfolio Mode (This Repo)"]
        SPA --> Mock[Local Mock Adapter: localStorage]
    end

    subgraph Production["Production Architecture (Private)"]
        SPA -.-> ReadSeats[Read Seat Counter]
        ReadSeats -.-> DB[(Managed PostgreSQL: seats table + RLS)]
        SPA -.-> EdgeFn[Serverless Registration Proxy]
        EdgeFn -.-> Make[Make.com Automation Webhooks]
        SPA -.-> DecRPC[Atomic Seat Decrement RPC]
        DecRPC -.-> DB
        SPA -.-> PayHere[External PayHere Checkout]
        SPA -.-> WhatsApp[Webinar WhatsApp Groups]
    end
```

---

## 5. Project Directory Structure

```text
├── public/
│   ├── robots.txt                  # Search engine crawler directives
│   ├── sitemap.xml                 # Canonical public URL sitemap
│   └── placeholder.svg             # Fallback SVG graphic
├── src/
│   ├── assets/                     # Branded portfolio placeholder images
│   ├── components/
│   │   ├── ui/                     # shadcn/ui + Radix UI primitives
│   │   ├── SEO.tsx                 # Route metadata & JSON-LD injector
│   │   ├── StickyNav.tsx           # Responsive navigation header
│   │   ├── VideoHero.tsx           # Landing hero section
│   │   ├── ImageLightbox.tsx       # Gallery lightbox modal
│   │   └── ...                     # Homepage & academy sections
│   ├── data/
│   │   ├── blogPosts.ts            # Static articles & podcast metadata
│   │   └── blogImages.ts           # Shared image resolver (UI + JSON-LD)
│   ├── hooks/                      # Custom UI & theme hooks
│   ├── integrations/
│   │   └── supabase/
│   │       ├── client.ts           # Portfolio local mock adapter
│   │       └── types.ts            # Generated database type definitions
│   ├── lib/                        # Utility helpers (`cn`)
│   ├── pages/                      # Lazy-loaded route screens
│   ├── utils/
│   │   ├── seoPolicy.ts            # Primary origin, titles, robots policy
│   │   └── structuredData.ts       # Schema.org JSON-LD builders
│   ├── App.tsx                     # Providers, Suspense boundary & routes
│   └── main.tsx                    # React entry point + HelmetProvider
├── tests/
│   └── seoPolicy.test.ts           # Bun unit tests for SEO & course facts
├── index.html                      # Entry HTML with `data-rh` SEO fallbacks
├── vite.config.ts                  # Vite, SWC, imagetools & chunk config
├── tailwind.config.ts              # Design tokens & Tailwind setup
└── package.json                    # Scripts & dependencies
```

---

## 6. Frontend Architecture

- **Entry & Providers:** [`src/main.tsx`](src/main.tsx) wraps the app in `StrictMode` and `HelmetProvider`. [`src/App.tsx`](src/App.tsx) configures `QueryClientProvider`, `TooltipProvider`, toast containers, and `BrowserRouter`.
- **Route Splitting:** Every page component in `src/pages/` is imported with `React.lazy()` and wrapped in `<Suspense>`, ensuring visitors landing on `/webinar` do not download unrelated blog or gallery bundles.
- **Route Map:**
  - `/` — Homepage (`Index.tsx`)
  - `/course-details` — Course syllabus, gallery, and accreditation (`CourseDetails.tsx`)
  - `/lectures-modules` — Faculty profiles and module breakdown (`LecturesModules.tsx`)
  - `/about`, `/faq`, `/policies` — Academy information pages
  - `/webinar`, `/webinars1`, `/webinars2` — English & Sinhala webinar registration flows (`/free-session` redirects to `/webinar`)
  - `/blog`, `/blog/:slug` — Editorial articles and podcast episodes
  - `/register-now`, `/english` — Payment information pages (`noindex, follow`)
  - `*` — 404 fallback (`NotFound.tsx`, `noindex, follow`)
- **Asset Pipeline:** [`vite.config.ts`](vite.config.ts) registers `vite-imagetools` so grid thumbnails and blog covers are resized and converted to WebP at build time, while gallery lightboxes retain full-size sources.

---

## 7. Backend, Database & Authentication Architecture

- **Production Backend (Overview):** In production, webinar registrations are submitted to a Deno/TypeScript serverless edge function that validates fields (name, email, phone digits, interest limits), normalizes payloads, and forwards them to server-side Make.com webhook secrets. Student PII is forwarded to the automation workflow rather than stored in the application database.
- **Database Schema (Overview):** A single PostgreSQL table (`public.seats`) tracks remaining seat counts by webinar ID (`free_session`, `webinars1`, `webinars2`) with Row-Level Security (RLS) enabled and an atomic `decrement_seats` PL/pgSQL function that floors counts at zero.
- **Authentication & Roles:** This is a public marketing and lead-capture website. There are no student logins, admin dashboards, or role-based access control (RBAC) portals.
- **Portfolio Mock Adapter:** To keep production endpoints and database migrations private, [`src/integrations/supabase/client.ts`](src/integrations/supabase/client.ts) provides a local `localStorage`-backed mock implementing the same query/function/RPC interface.

---

## 8. External Services & Integrations

In production, the site integrates with:
- **Make.com:** Receives validated webinar registration payloads via server-only webhooks.
- **PayHere:** External payment gateway linked from `/register-now` and `/english` (no card data is handled inside this app).
- **WhatsApp:** Post-registration group links and direct inquiry buttons.
- **YouTube:** Embedded podcast episodes and thumbnails.
- **Analytics:** Google Analytics 4 and Meta Pixel (removed from [`index.html`](index.html) in this public portfolio build).

---

## 9. Environment Variables & Configuration

No environment variables are required to run this portfolio edition locally. Optional override variables are documented in [`.env.example`](.env.example):

| Variable | Purpose |
| --- | --- |
| `VITE_WHATSAPP_GROUP_FREE_SESSION` | Optional redirect URL after `/webinar` demo submission |
| `VITE_WHATSAPP_GROUP_WEBINARS1` | Optional redirect URL after `/webinars1` demo submission |
| `VITE_WHATSAPP_GROUP_WEBINARS2` | Optional redirect URL after `/webinars2` demo submission |
| `VITE_PAYHERE_*_URL` | Optional external checkout URLs for payment buttons |

---

## 10. Local Installation & Development

**Prerequisites:** Node.js 20+ (tested on Node 22) and [Bun](https://bun.sh/) (for running the test suite).

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/pro-realtors-academy-portfolio.git
cd pro-realtors-academy-portfolio

# 2. Install dependencies
npm install

# 3. (Optional) Copy placeholder environment file
cp .env.example .env.local

# 4. Start the Vite development server (http://localhost:8080)
npm run dev
```

---

## 11. Build & Testing

```bash
# Production build (outputs to dist/)
npm run build

# Preview the production bundle locally
npm run preview

# Run SEO & structured-data unit tests
bun run test

# Run ESLint
npm run lint
```

---

## 12. Security Considerations

- **No Secrets in Source:** Production webhook URLs, database credentials, and private invite/payment links are excluded from this repository.
- **Clean History:** This portfolio repository is initialized independently from the private business repository and does not contain internal commit history or workspace metadata.
- **Client vs. Server Boundaries:** All `VITE_` environment variables are public at runtime; sensitive credentials belong exclusively in server-side secret managers.
- See [`SECURITY.md`](SECURITY.md) for responsible disclosure guidelines.

---

## 13. Future Improvements

- Consolidate seat-counter decrementing inside the server-side registration handler so seat mutations are atomically tied to verified submissions.
- Add server-side bot protection (e.g., Cloudflare Turnstile) and IP rate limiting on public registration endpoints.
- Expand automated test coverage to include React Testing Library integration tests for webinar form validation and route rendering.
- Clean up remaining pre-existing ESLint warnings and strict TypeScript types in legacy UI components.
