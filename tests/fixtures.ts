import { expect, Page, test as base } from '@playwright/test';
import { login } from './login.spec';

export const test = base.extend<{ page: Page }, { authenticatedPage: Page }>({
  authenticatedPage: [async ({ browser }, use) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    try {
      await login(page);
      await use(page);
    } finally {
      await context.close();
    }
  }, { scope: 'worker', timeout: 90_000 }],
  page: async ({ authenticatedPage }, use) => {
    await use(authenticatedPage);
  },
});

export { expect };
