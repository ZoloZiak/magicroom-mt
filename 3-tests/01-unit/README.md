# Testing — MagicRoom

## Test Commands

```bash
npm run test          # Unit tests (109 tests)
npm run test:e2e     # E2E tests (165 tests)
npm run test:watch   # Watch mode
```

## Test Structure

```
3-tests/01-unit/            # UNIT TESTS (Vitest)
├── admin.test.ts           # admin dashboard math, admin-auth (password, signed session)
├── analytics.test.ts       # GA4 tracking
├── content.test.ts         # data integrity of 1-content/02-json via 03-data/content
├── github-content.test.ts  # GitHub Contents API helpers, admin form parsing
├── i18n.test.ts            # SK/EN slug mapping and URL switching
├── mobile-menu.test.ts     # mobile menu logic
└── site.test.ts            # config, navigation, schemas

3-tests/02-e2e/             # E2E TESTS (Playwright), needs ADMIN_PASSWORD for admin specs
```

## Current Coverage

| Type | Count | Status |
|------|-------|--------|
| Unit tests | 109 | ✅ Passing |
| E2E tests | 165 | ✅ Passing |
| Mobile menu tests | 15 | ✅ Passing |

## CI/CD

GitHub Actions runs tests automatically on every `git push` to main:
- `npm run test` — unit tests
- `npm run test:e2e` — E2E tests (requires dev server on port 4321)

## Adding Tests

### Unit Test
Add to `testing/`:
```typescript
import { describe, it, expect } from 'vitest';

describe('Feature', () => {
  it('should work', () => {
    expect(true).toBe(true);
  });
});
```

### E2E Test
Add to `e2e/`:
```typescript
import { test, expect } from '@playwright/test';

test('feature works', async ({ page }) => {
  await page.goto('/');
  // ...
});
```