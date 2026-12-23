import { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginBtn: Locator;
  readonly registrationAllTab: Locator;
  readonly registrationTabs: Locator;
  readonly registrationAllPanel: Locator;
  readonly registrationTable: Locator;
  readonly registrationColumnHeaders: Locator;
  readonly registrationSearchInput: Locator;
  readonly registrationSearchButton: Locator;
  readonly registrationClearButton: Locator;
  readonly registrationStateFilter: Locator;
  readonly registrationDistrictFilter: Locator;
  readonly registrationBranchFilter: Locator;
  readonly registrationVillageFilter: Locator;
  readonly registrationDateFilter: Locator;
  readonly registrationSubmissionStatus: Locator;
  readonly registrationVerificationStatus: Locator;
  readonly registrationAppAccess: Locator;
  readonly registrationGender: Locator;
  readonly registrationSaheliType: Locator;
  readonly registrationRows: Locator;
  readonly registrationSignUpForm: Locator;
  readonly registrationDownloadButton: Locator;
  readonly registrationPagination: Locator;
  readonly registrationNextPageButton: Locator;
  readonly registrationPreviousPageButton: Locator;
  readonly registrationAlert: Locator;

  constructor(private readonly page: Page) {
    this.username = page.getByPlaceholder('Your Phone Number');
    this.password = page.getByPlaceholder('Your Password');
    this.loginBtn = page.getByRole('button', { name: 'Login' });
    this.registrationAllTab = page.getByRole('tab', { name: 'All', exact: true });
    this.registrationTabs = page.getByRole('tab');
    this.registrationAllPanel = page.getByRole('tabpanel', { name: 'All', exact: true });
    this.registrationTable = this.registrationAllPanel.getByRole('table');
    this.registrationColumnHeaders = this.registrationAllPanel.getByRole('columnheader');
    this.registrationSearchInput = this.registrationAllPanel.getByPlaceholder('Name, Phone, FM ID');
    this.registrationSearchButton = this.registrationAllPanel.getByRole('button', { name: 'Search', exact: true });
    this.registrationClearButton = this.registrationAllPanel
      .getByRole('button', { name: 'Clear', exact: true });
    this.registrationStateFilter = this.registrationAllPanel.getByPlaceholder('State');
    this.registrationDistrictFilter = this.registrationAllPanel.getByPlaceholder('District');
    this.registrationBranchFilter = this.registrationAllPanel.getByPlaceholder('Branch');
    this.registrationVillageFilter = this.registrationAllPanel.getByPlaceholder('Village');
    this.registrationDateFilter = this.registrationAllPanel.getByPlaceholder('Registration Date');
    this.registrationSubmissionStatus = this.registrationAllPanel.locator('ng-select[name=sub_status]');
    this.registrationVerificationStatus = this.registrationAllPanel.locator('ng-select[name=ver_status]');
    this.registrationAppAccess = this.registrationAllPanel.locator('ng-select[name=saheli_access]').nth(0);
    this.registrationGender = this.registrationAllPanel.locator('ng-select[name=saheli_access]').nth(1);
    this.registrationSaheliType = this.registrationAllPanel.locator('ng-select[name=user_type]');
    this.registrationRows = this.registrationAllPanel.getByRole('row');
    this.registrationSignUpForm = page.getByText('Sign Up Form', { exact: true });
    this.registrationDownloadButton = page.getByRole('button', { name: /download/i });
    this.registrationPagination = this.registrationAllPanel.getByRole('navigation', { name: 'Pagination' });
    this.registrationNextPageButton = this.registrationPagination.locator('li.pagination-next a');
    this.registrationPreviousPageButton = this.registrationPagination.locator('li.pagination-previous a');
    this.registrationAlert = page.getByRole('alert');
  }

  async goto(url: string) {
    await this.page.goto(url, {
      waitUntil: 'domcontentloaded',
      timeout: 60_000,
    });
  }

  async login(user: string, pass: string) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginBtn.click();
  }

  async openRegistrationAllTab() {
    await this.registrationAllTab.evaluate(tab => (tab as HTMLElement).click());
    const selected = await this.registrationAllTab.getAttribute('aria-selected');
    if (selected !== 'true') {
      throw new Error('Failed to select the All registration tab');
    }
  }

  async visitRegistrationTabs() {
    const tabCount = await this.registrationTabs.count();

    for (let index = 0; index < tabCount; index++) {
      await this.registrationTabs.nth(index).click();
    }

    await this.openRegistrationAllTab();
  }

  async searchRegistrations(searchText: string) {
    await this.registrationSearchInput.fill(searchText);
    await this.registrationSearchButton.click();
  }

  async clearRegistrationFilters() {
    await this.registrationClearButton.click();
  }

  async selectRegistrationSubmissionStatus(status: 'Pending' | 'Submitted') {
    await this.selectRegistrationOption(this.registrationSubmissionStatus, status);
  }

  async selectRegistrationVerificationStatus(status: 'Verified' | 'Pending') {
    await this.selectRegistrationOption(this.registrationVerificationStatus, status);
  }

  async selectRegistrationAppAccess(access: 'Active' | 'Inactive') {
    await this.selectRegistrationOption(this.registrationAppAccess, access);
  }

  async selectRegistrationGender(gender: 'All' | 'Female' | 'Male' | 'Other') {
    await this.selectRegistrationOption(this.registrationGender, gender);
  }

  async selectRegistrationSaheliType(
    type: 'Saheli' | 'Super Saheli' | 'SWB' | 'WBC' | 'SWB Mapping' | 'B2B' | 'FPS',
  ) {
    await this.selectRegistrationOption(this.registrationSaheliType, type);
  }

  async selectRegistrationDate(date: Date) {
    await this.registrationDateFilter.click();
    await this.page.getByRole('button', { name: 'Choose month and year' }).click();

    const year = String(date.getFullYear());
    const yearCell = this.page.locator('owl-date-time-container td').filter({
      hasText: new RegExp(`^${year}$`),
    });

    for (let attempt = 0; attempt < 10 && (await yearCell.count()) === 0; attempt++) {
      await this.page.getByRole('button', { name: 'Previous 21 years' }).click();
    }

    await yearCell.click();
    const month = date.toLocaleString('en-US', { month: 'short' });
    await this.page.locator('owl-date-time-container td').filter({
      hasText: new RegExp(`^${month}$`),
    }).click();
    await this.page.getByLabel(
      date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      { exact: true },
    ).click();
  }

  private async selectRegistrationOption(filter: Locator, option: string) {
    await filter.click();
    await this.page.locator('.ng-option').filter({ hasText: new RegExp(`^${option}$`) }).click();
  }
}