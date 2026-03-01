# Personal Website Technical Design (Next.js + Payload)

Date: 2026-03-01
Owner: Amen
Status: Confirmed

## 1. Scope And Goals

This project is a mixed personal website that combines branding pages, project showcase, blog publishing, and interactive capabilities (contact collection and admin operations). The primary goal is to ship a production-usable site quickly with low maintenance cost while retaining clear extension paths for future business needs.

Core goals:
- Build frontend and CMS backend in one codebase for faster delivery.
- Support visual content management for non-technical editing.
- Keep SEO performance strong for portfolio and blog discoverability.
- Establish minimum but reliable security, observability, and test baselines.
- Add internationalization from day one to avoid later migration overhead.

Non-goals for phase 1:
- No multi-step content approval workflow.
- No complex fine-grained RBAC matrix.
- No full analytics platform beyond basic telemetry hooks.

## 2. Technology Selection (Recommended Baseline A)

Recommended stack:
- Framework: Next.js (App Router) + TypeScript
- Styling/UI: Tailwind CSS + shadcn/ui
- CMS: Payload CMS (embedded in same app)
- Database: PostgreSQL
- Media storage: S3-compatible object storage (AWS S3 or Cloudflare R2)
- Testing: Vitest + Playwright

Why this stack:
- Single-repo and single-service architecture reduces context switching.
- Payload gives a visual admin panel and flexible typed collections.
- Next.js App Router supports hybrid rendering and modern SEO patterns.
- Postgres + object storage gives durable and scalable content/media foundation.
- Testing stack balances fast feedback (unit) and confidence (E2E).

Alternatives considered:
- Managed CMS (Sanity/Contentful): fast start but stronger vendor lock-in.
- Fully separated backend (NestJS): highest control but higher complexity.

## 3. Architecture And Module Boundaries

The app is organized as one Next.js application with clear logical boundaries:

- Public experience layer: marketing pages, projects, blog, about, contact.
- Admin/content layer: Payload admin under protected routes (`/admin`).
- Data layer: PostgreSQL for structured content, object storage for media files.
- Delivery layer: ISR/revalidation for freshness with predictable performance.

Routing strategy:
- Route groups split public and admin concerns.
- Locale-aware paths are used for all public pages.
- Admin keeps a single canonical language UI initially (can be expanded later).

Rendering strategy:
- Home, about, and stable profile pages are static or ISR.
- Blog/project lists and details use targeted revalidation.
- Content updates trigger revalidation hooks to refresh affected pages only.

This architecture keeps phase-1 complexity manageable while preserving flexibility for later service decomposition if traffic or features grow.

## 4. Content Model And Data Flow

Collections:
- `users`: admin identities and roles.
- `posts`: blog articles.
- `projects`: portfolio projects and case studies.
- `experiences`: work/learning timeline.
- `contacts`: contact form submissions.

Globals:
- `siteSettings`: global brand info, social links, default SEO.
- `navigation`: header/footer entries by locale.
- `homePage`: homepage section config by locale.

Shared content fields (posts/projects):
- `title`, `slug`, `summary`, `coverImage`, `content`, `tags`
- `status` (`draft`/`published`), `publishedAt`
- `seo` (`title`, `description`, `ogImage`)

Project-specific fields:
- `repoUrl`, `demoUrl`, `techStack`, `highlight`

Data flow:
1. Editor updates content in Payload admin.
2. Payload validates schema/slug uniqueness and saves draft or publish state.
3. On publish/update, hooks trigger path/tag revalidation.
4. Public pages fetch fresh or cached content based on route policy.

## 5. Internationalization Strategy (Added)

Internationalization is included in phase 1 to support bilingual or multilingual growth without structural rework.

Locale plan:
- Initial locales: `zh-CN` and `en-US`.
- URL strategy: locale-prefixed routing (for example, `/zh/projects/...`, `/en/projects/...`).
- Default locale fallback: `zh-CN` (configurable).

Content strategy:
- Localizable fields are stored per locale in CMS (title, summary, body, SEO, nav labels).
- Non-localized fields remain shared (media references, timestamps, tech tags where appropriate).
- Publishing can be locale-scoped so one locale can go live independently.

Rendering and fallback:
- If requested locale content is missing, fallback to default locale with visible editorial warning in admin preview.
- Public UI should avoid mixed-language blocks by validating critical locale fields before publish.

SEO and discoverability:
- Generate locale-specific metadata and canonical URLs.
- Emit `hreflang` alternates per page.
- Keep translated slugs if desired, but maintain stable internal content IDs.

Operational guidance:
- Start with two locales only; avoid over-expanding languages early.
- Add translation completeness indicators in admin list views.

## 6. Security, Error Handling, And Permissions

Authentication:
- Use Payload built-in auth for admin access.
- Protect all admin routes; redirect unauthenticated users to login.

Authorization (phase 1):
- `owner`: full permissions, including user and settings management.
- `editor`: content CRUD with restricted system-level access.
- `contacts` deletion limited to `owner`; editors can read/mark status.

Security controls:
- Whitelist response fields for public endpoints.
- Server-side validate upload MIME type and file size.
- Apply rate limit + honeypot for contact form anti-abuse.

Error handling:
- UI: dedicated `error` and `not-found` boundaries.
- API: consistent error shape (`code`, `message`, `requestId`).
- Logging: structured logs with route, actor, operation, duration, status.

## 7. Testing And Delivery Plan

Testing pyramid (pragmatic):
- Unit: slug utils, permission guards, validation logic (Vitest).
- Integration: payload hooks, publish/revalidate path, contact persistence.
- E2E (Playwright): homepage visit, project detail path, post publish visibility, contact submit flow.

Milestones:
- M1 Foundation: scaffold app, integrate Payload + Postgres, admin auth, baseline schema.
- M2 Content Loop: posts/projects/globals CRUD, public rendering, revalidation flow, locale routing.
- M3 Production Hardening: SEO metadata, hreflang, logging, rate-limit, E2E baseline in CI.

Acceptance criteria:
- Admin can publish localized content.
- Public site reflects updates through intended cache policy.
- Core user journeys are covered by automated tests.
- Errors are diagnosable without exposing internals.

## 8. Initial Folder Blueprint

```
app/
  [locale]/
    (public)/
      page.tsx
      projects/
      blog/
      about/
      contact/
    layout.tsx
  (admin)/
    admin/...
lib/
  cms/
  i18n/
  seo/
payload/
  collections/
  globals/
tests/
  unit/
  integration/
  e2e/
docs/
  plans/
```

## 9. Decision Summary

Confirmed decisions:
- Adopt baseline A: Next.js + Payload + Postgres + S3/R2 in one app.
- Keep phase-1 role model simple (`owner`, `editor`).
- Include internationalization in phase 1 (`zh-CN`, `en-US`, locale-prefixed routes).
- Execute with three incremental milestones (M1/M2/M3).

## 10. Implementation Progress

- 2026-03-01: M1 started with Next.js scaffold, i18n route skeleton, Payload base configuration, and baseline tests.
