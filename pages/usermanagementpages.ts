import { expect, Locator, Page } from '@playwright/test';

export class UserManagementPage {
  readonly navigationLink: Locator;
  readonly userTable: Locator;
  readonly columnHeaders: Locator;
  readonly userRows: Locator;
  readonly createUserButton: Locator;
  readonly fullNameInput: Locator;
  readonly mobileInput: Locator;
  readonly passwordInput: Locator;
  readonly fmCodeInput: Locator;
  readonly registrationDateInput: Locator;
  readonly pincodeInput: Locator;
  readonly createButton: Locator;

  constructor(private readonly page: Page) {
    this.navigationLink = page.locator('mat-nav-list')
      .getByRole('link', { name: 'Users', exact: true });
    this.userTable = page.getByRole('table').first();
    this.columnHeaders = this.userTable.getByRole('columnheader');
    this.userRows = this.userTable.getByRole('row');
    this.createUserButton = page.getByRole('button', { name: 'Add User', exact: true });
    this.fullNameInput = page.locator('input[name="firstName"]');
    this.mobileInput = page.locator('input[name="contactNumber"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.fmCodeInput = page.locator('input[name="vleCode"]');
    this.registrationDateInput = page.locator('input[name="endDate"]');
    this.pincodeInput = page.locator('input[name="zipcode"]');
    this.createButton = page.getByRole('button', { name: 'Create', exact: true });
  }

  async open() {
    if (!/\/user-management(?:\/|$)/.test(this.page.url())) {
      await this.navigationLink.click();
    }

    await expect(this.page).toHaveURL(/\/user-management(?:\/|$)/);
  }

  async selectRoleOption(controlName: string, value: string) {
    const control = this.page.locator(`ng-select[name="${controlName}"]`);
    await control.click();
    const option = this.page.locator('.ng-option').filter({
      hasText: new RegExp(`^${escapeRegExp(value)}$`),
    });
    await expect(option).toBeVisible();
    await option.click();
  }

  async selectFormType(value: string) {
    await this.page.locator('mat-select[name="formSelection"]').click();
    const option = this.page.locator('mat-option').filter({
      hasText: new RegExp(`^${escapeRegExp(value)}$`),
    });
    await expect(option).toBeVisible();
    await option.click();
  }
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
