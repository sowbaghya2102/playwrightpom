import { expect, test } from './fixtures';
import { UserManagementPage } from '../pages/usermanagementpages';

test.describe.configure({ mode: 'serial' });

test.describe('User Management after Registration', () => {
  test('USR-001: Open user management with the authenticated administrator', async ({ page }) => {
    const userManagementPage = new UserManagementPage(page);

    await userManagementPage.open();
    await expect(page).toHaveURL(/\/user-management(?:\/|$)/);
    await expect(userManagementPage.userTable).toBeVisible();
  });

  test('USR-002: Deny access to a user without user-management permission', async () => {
    test.skip(true, 'Requires a separate account without user-management permission.');
  });

  test('USR-003: Restrict write actions for a read-only user-management role', async () => {
    test.skip(true, 'Requires a separate read-only user-management account.');
  });

  test('USR-004: Load user list with column headers and records', async ({ page }) => {
    const userManagementPage = new UserManagementPage(page);
    const expectedHeaders = [
      'FM ID',
      'User Name',
      'User Mobile #',
      'Gender',
      'Role',
      'Village',
      'Branch',
      'District',
      'Date of Registration',
      'Allowed Warehouse/s',
      'Territory Manager',
      'Business Name',
      'Latitude',
      'Longitude',
      'Actions',
    ];

    await userManagementPage.open();
    await expect(userManagementPage.columnHeaders).toHaveText(expectedHeaders);
    await expect(userManagementPage.userRows.nth(1)).toBeVisible();
  });

  test('USR-DEBUG: Inspect Users tabs and search controls', async ({ page }) => {
    const userManagementPage = new UserManagementPage(page);
    await userManagementPage.open();
    const tabs = [
      { name: 'Users', href: '/user-management/users/list-users' },
      { name: 'Roles', href: '/user-management/roles/list-roles' },
      { name: 'Customers', href: '/user-management/customers/list-customers' },
      { name: 'Customers linked saheli', href: '/user-management/customers/list-customer-linked-saheli' },
    ];

    for (const tab of tabs) {
      await page.locator(`a[href="${tab.href}"]`).last().click();
      await page.waitForURL(url => url.pathname === tab.href);
      const inputs = await page.locator('input').evaluateAll(elements =>
        elements.map(element => ({
          name: element.getAttribute('name'),
          placeholder: element.getAttribute('placeholder'),
          type: element.getAttribute('type'),
          parent: element.parentElement?.parentElement?.className ?? '',
        })),
      );
      const selects = await page.locator('ng-select, mat-select').evaluateAll(elements =>
        elements.map(element => ({
          name: element.getAttribute('name'),
          placeholder: element.getAttribute('placeholder'),
          type: element.tagName,
        })),
      );
      const buttons = await page.locator('button').evaluateAll(elements =>
        elements.map(element => ({
          text: element.innerText.trim(),
          icon: element.querySelector('mat-icon')?.innerText.trim() ?? '',
          className: element.className,
          title: element.getAttribute('title'),
          ariaLabel: element.getAttribute('aria-label'),
        })).filter(element => element.text || element.title || element.ariaLabel),
      );
      const headers = await page.getByRole('columnheader').allInnerTexts();
      console.log(`USR_TAB_${tab.name}`, JSON.stringify({ inputs, selects, buttons, headers }));
    }
  });
});
