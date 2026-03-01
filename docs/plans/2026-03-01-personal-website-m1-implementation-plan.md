# Personal Website M1 Foundation Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Bootstrap a production-ready Next.js + Payload foundation with locale-aware routing (`zh-CN`, `en-US`) and admin-ready content schemas.

**Architecture:** Use one Next.js App Router application as both public site and CMS host. Keep CMS models and i18n infrastructure in place first, then add minimal public pages and revalidation-ready data access boundaries. Prioritize phase-1 simplicity while preserving extension points.

**Tech Stack:** Next.js, TypeScript, Tailwind CSS, Payload CMS, PostgreSQL adapter, pnpm, Vitest, Playwright

---

### Task 1: Bootstrap Next.js App (pnpm, App Router)

**Files:**
- Create: `package.json`, `next.config.ts`, `app/layout.tsx`, `app/page.tsx`, `tailwind.config.ts`, `postcss.config.mjs`, `tsconfig.json`
- Create: `.gitignore`, `.env.example`, `README.md`
- Modify: `docs/plans/2026-03-01-personal-website-tech-design.md` (link to implementation status)

**Step 1: Write the failing test**

Create `tests/unit/smoke/project-structure.test.ts`:

```ts
import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('project scaffold', () => {
  it('has next app entry files', () => {
    expect(existsSync('app/layout.tsx')).toBe(true);
    expect(existsSync('app/page.tsx')).toBe(true);
  });
});
```

**Step 2: Run test to verify it fails**

Run: `pnpm vitest tests/unit/smoke/project-structure.test.ts`
Expected: FAIL because scaffold files do not exist yet.

**Step 3: Write minimal implementation**

Initialize Next.js with TypeScript + Tailwind + App Router and create baseline environment files.

**Step 4: Run test to verify it passes**

Run: `pnpm vitest tests/unit/smoke/project-structure.test.ts`
Expected: PASS.

**Step 5: Commit**

```bash
git add .
git commit -m "chore: bootstrap nextjs foundation with pnpm"
```

### Task 2: Add Internationalization Skeleton

**Files:**
- Create: `src/i18n/config.ts`
- Create: `src/i18n/dictionaries/en-US.ts`
- Create: `src/i18n/dictionaries/zh-CN.ts`
- Create: `app/[locale]/layout.tsx`
- Create: `app/[locale]/(public)/page.tsx`
- Create: `proxy.ts`
- Modify: `app/layout.tsx`

**Step 1: Write the failing test**

Create `tests/unit/i18n/locale-config.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { defaultLocale, locales } from '@/i18n/config';

describe('locale config', () => {
  it('supports zh-CN and en-US', () => {
    expect(locales).toEqual(['zh-CN', 'en-US']);
    expect(defaultLocale).toBe('zh-CN');
  });
});
```

**Step 2: Run test to verify it fails**

Run: `pnpm vitest tests/unit/i18n/locale-config.test.ts`
Expected: FAIL because i18n config is missing.

**Step 3: Write minimal implementation**

Create locale config and dictionary files, add locale segment layout and default locale redirect/proxy behavior.

**Step 4: Run test to verify it passes**

Run: `pnpm vitest tests/unit/i18n/locale-config.test.ts`
Expected: PASS.

**Step 5: Commit**

```bash
git add .
git commit -m "feat: add locale routing skeleton and dictionaries"
```

### Task 3: Integrate Payload CMS Base Configuration

**Files:**
- Create: `payload.config.ts`
- Create: `src/payload/collections/users.ts`
- Create: `src/payload/collections/posts.ts`
- Create: `src/payload/collections/projects.ts`
- Create: `src/payload/globals/site-settings.ts`
- Create: `src/payload/globals/navigation.ts`
- Create: `src/payload/globals/home-page.ts`
- Create: `src/payload/access/is-owner-or-editor.ts`
- Create: `src/payload/payload-types.ts` (generated later)
- Modify: `package.json`

**Step 1: Write the failing test**

Create `tests/unit/payload/config.test.ts`:

```ts
import config from '../../../payload.config';
import { describe, expect, it } from 'vitest';

describe('payload config', () => {
  it('registers required collections', () => {
    const slugs = config.collections?.map((entry) => entry.slug) ?? [];
    expect(slugs).toContain('users');
    expect(slugs).toContain('posts');
    expect(slugs).toContain('projects');
  });
});
```

**Step 2: Run test to verify it fails**

Run: `pnpm vitest tests/unit/payload/config.test.ts`
Expected: FAIL because payload config is missing.

**Step 3: Write minimal implementation**

Install Payload packages, create config and core collections/globals with localized fields where needed.

**Step 4: Run test to verify it passes**

Run: `pnpm vitest tests/unit/payload/config.test.ts`
Expected: PASS.

**Step 5: Commit**

```bash
git add .
git commit -m "feat: add payload cms base config and content models"
```

### Task 4: Add Minimal Public Pages And Metadata Base

**Files:**
- Create: `app/[locale]/(public)/projects/page.tsx`
- Create: `app/[locale]/(public)/blog/page.tsx`
- Create: `app/[locale]/(public)/about/page.tsx`
- Create: `app/[locale]/(public)/contact/page.tsx`
- Create: `app/[locale]/(public)/not-found.tsx`
- Modify: `app/[locale]/layout.tsx`

**Step 1: Write the failing test**

Create `tests/e2e/home.spec.ts`:

```ts
import { test, expect } from '@playwright/test';

test('default locale home renders', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/zh-CN$/);
});
```

**Step 2: Run test to verify it fails**

Run: `pnpm playwright test tests/e2e/home.spec.ts`
Expected: FAIL before locale route pages are complete.

**Step 3: Write minimal implementation**

Create locale public routes and basic metadata placeholders compatible with SEO/i18n expansion.

**Step 4: Run test to verify it passes**

Run: `pnpm playwright test tests/e2e/home.spec.ts`
Expected: PASS.

**Step 5: Commit**

```bash
git add .
git commit -m "feat: add localized public route skeleton pages"
```

### Task 5: CI-Friendly Scripts And Developer Experience Baseline

**Files:**
- Modify: `package.json`
- Create: `vitest.config.ts`
- Create: `playwright.config.ts`
- Create: `tests/setup/vitest.setup.ts`
- Create: `.env.example`

**Step 1: Write the failing test**

Run script expectation checks:

```bash
pnpm run typecheck
```

Expected: command missing initially.

**Step 2: Run test to verify it fails**

Run:
- `pnpm run lint`
- `pnpm run test`

Expected: missing script or configuration failures.

**Step 3: Write minimal implementation**

Add standard scripts: `dev`, `build`, `start`, `lint`, `typecheck`, `test`, `test:e2e`.

**Step 4: Run test to verify it passes**

Run:
- `pnpm run lint`
- `pnpm run typecheck`
- `pnpm run test`

Expected: PASS with baseline tests.

**Step 5: Commit**

```bash
git add .
git commit -m "chore: add testing and developer scripts baseline"
```

