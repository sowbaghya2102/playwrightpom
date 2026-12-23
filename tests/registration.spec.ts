import { readFile } from 'node:fs/promises';
import { Download, Locator, Page } from '@playwright/test';
import { expect, test } from './fixtures';
import { LoginPage } from '../pages/loginpages';

test.beforeEach(async ({ page }) => {
  test.setTimeout(180_000);
  const loginPage = registrationPage(page);
  await expect(loginPage.registrationAllTab).toBeVisible({ timeout: 60_000 });
  await loginPage.openRegistrationAllTab();
  await loginPage.clearRegistrationFilters();
});

test.describe.configure({ mode: 'serial' });

function registrationPage(page: Page) {
  return new LoginPage(page);
}

async function expectEveryRowCellToMatch(
  loginPage: LoginPage,
  columnIndex: number,
  expectedValue: string,
) {
  await expect(loginPage.registrationRows.nth(1)).toBeVisible();
  const rowCount = await loginPage.registrationRows.count();
  for (let index = 1; index < rowCount; index++) {
    await expect(loginPage.registrationRows.nth(index).getByRole('cell').nth(columnIndex))
      .toHaveText(expectedValue);
  }
}

async function expectEveryRowCellToContain(
  loginPage: LoginPage,
  columnIndex: number,
  expectedValue: string,
) {
  await expect(loginPage.registrationRows.nth(1)).toBeVisible();
  const rowCount = await loginPage.registrationRows.count();
  for (let index = 1; index < rowCount; index++) {
    await expect(loginPage.registrationRows.nth(index).getByRole('cell').nth(columnIndex))
      .toContainText(expectedValue);
  }
}

function registrationRow(page: Page, fmid: string) {
  return page.getByRole('tabpanel', { name: 'All', exact: true })
    .getByRole('row')
    .filter({ hasText: fmid });
}

async function searchByFmid(loginPage: LoginPage, fmid: string) {
  await loginPage.clearRegistrationFilters();
  await loginPage.registrationSearchInput.fill(fmid);
  await loginPage.registrationSearchButton.click();
}

async function getVisibleFmids(loginPage: LoginPage) {
  const rowCount = await loginPage.registrationRows.count();
  const fmids: string[] = [];

  for (let index = 1; index < rowCount; index++) {
    fmids.push((await loginPage.registrationRows.nth(index).getByRole('cell').nth(0).innerText()).trim());
  }

  return fmids;
}

async function clickPaginationPage(pagination: Locator, pageNumber: string) {
  const pageLinks = pagination.locator(
    'li:not(.pagination-previous):not(.pagination-next):not(.current) a',
  );

  for (let index = 0; index < await pageLinks.count(); index++) {
    const link = pageLinks.nth(index);
    const number = (await link.locator('span').last().innerText()).trim();
    if (number === pageNumber) {
      await link.click();
      return;
    }
  }

  throw new Error(`Pagination page ${pageNumber} is not available`);
}

async function loginWithCredentials(page: Page, phone: string, password: string) {
  const loginPage = registrationPage(page);
  await loginPage.goto(process.env.BASE_URL ?? 'https://qa.frontiermarkets.in');
  await loginPage.login(phone, password);
  await expect(loginPage.registrationAllTab).toBeVisible({ timeout: 60_000 });
}

async function accessToggle(row: Locator) {
  const switchLocator = row.getByRole('switch');
  if (await switchLocator.count()) {
    return switchLocator;
  }

  return row.getByRole('checkbox');
}

async function isToggleEnabled(toggle: Locator) {
  if ((await toggle.getAttribute('type')) === 'checkbox') {
    return toggle.isChecked();
  }

  return (await toggle.getAttribute('aria-checked')) === 'true';
}

async function expectNonEmptyDownload(download: Download) {
  const downloadPath = await download.path();
  expect(downloadPath).toBeTruthy();
  const file = await readFile(downloadPath!);
  expect(file.length).toBeGreaterThan(0);
  expect(download.suggestedFilename()).toMatch(/\.(csv|xlsx?|xls)$/i);
  return file;
}

test('REG-003: Dashboard list contents and columns', async ({ page }) => {
  const loginPage = registrationPage(page);
  const expectedColumns = [
    'FMID',
    'Name',
    'Phone',
    'State',
    'District',
    'Branch',
    'Village',
    'Submission status',
    'Verification status',
    'Business Name',
    'Saheli App Access',
    'Actions',
  ];

  await loginPage.openRegistrationAllTab();
  await expect(loginPage.registrationColumnHeaders).toHaveText(expectedColumns);
});

test('REG-007: Search using a full FMID', async ({ page }) => {
  const loginPage = registrationPage(page);
  const fmid = '9000091';

  await loginPage.searchRegistrations(fmid);

  await expect(loginPage.registrationRows).toHaveCount(2);
  await expect(loginPage.registrationRows.filter({ hasText: fmid })).toHaveCount(1);
});

test('REG-008: Search using a partial FMID', async ({ page }) => {
  const loginPage = registrationPage(page);

  await loginPage.searchRegistrations('956');

  await expect(loginPage.registrationRows.filter({ hasText: '956' }).first()).toBeVisible();
});

test('REG-009: Search using a phone number', async ({ page }) => {
  const loginPage = registrationPage(page);
  const phone = '8956231478';

  await loginPage.searchRegistrations(phone);

  await expect(loginPage.registrationRows).toHaveCount(2);
  await expect(loginPage.registrationRows.nth(1).getByRole('cell').nth(2)).toHaveText(phone);
});

test('REG-010: Search with no matching value', async ({ page }) => {
  const loginPage = registrationPage(page);

  await loginPage.searchRegistrations('NO_SUCH_REGISTRATION_000000');

  await expect(loginPage.registrationRows).toHaveCount(1);
});

test('REG-011: Search input edge cases', async ({ page }) => {
  const loginPage = registrationPage(page);

  await loginPage.searchRegistrations(' 8956231478 ');
  await expect(loginPage.registrationRows).toHaveCount(2);
  await expect(loginPage.registrationRows.nth(1).getByRole('cell').nth(2)).toHaveText('8956231478');

  await loginPage.searchRegistrations('aPuRvA tEsT');
  await expect(loginPage.registrationRows.filter({ hasText: 'Apurva test' }).first()).toBeVisible();

  await loginPage.searchRegistrations('!@#$%');
  await expect(loginPage.registrationRows).toHaveCount(1);

  await loginPage.searchRegistrations('');
  await expect(loginPage.registrationRows.nth(1)).toBeVisible();
});

test('REG-012: Filter by State', async ({ page }) => {
  const loginPage = registrationPage(page);

  await loginPage.clearRegistrationFilters();
  await loginPage.registrationStateFilter.fill('Rajasthan');
  await loginPage.registrationSearchButton.click();

  await expectEveryRowCellToMatch(loginPage, 3, 'Rajasthan');
});

test('REG-013: Filter by District', async ({ page }) => {
  const loginPage = registrationPage(page);

  await loginPage.clearRegistrationFilters();
  await loginPage.registrationStateFilter.fill('Rajasthan');
  await loginPage.registrationDistrictFilter.fill('jaipur');
  await loginPage.registrationSearchButton.click();

  await expectEveryRowCellToMatch(loginPage, 3, 'Rajasthan');
  await expectEveryRowCellToMatch(loginPage, 4, 'Jaipur');
});

test('REG-014: Filter by Branch', async ({ page }) => {
  const loginPage = registrationPage(page);

  await loginPage.clearRegistrationFilters();
  await loginPage.registrationStateFilter.fill('Rajasthan');
  await loginPage.registrationDistrictFilter.fill('Jaipur');
  await loginPage.registrationBranchFilter.fill('Jaipur');
  await loginPage.registrationSearchButton.click();

  await expectEveryRowCellToMatch(loginPage, 3, 'Rajasthan');
  await expectEveryRowCellToMatch(loginPage, 4, 'Jaipur');
  await expectEveryRowCellToMatch(loginPage, 5, 'Jaipur');
});

test('REG-015: Filter by Village', async ({ page }) => {
  const loginPage = registrationPage(page);

  await loginPage.clearRegistrationFilters();
  await loginPage.registrationStateFilter.fill('Rajasthan');
  await loginPage.registrationDistrictFilter.fill('Jaipur');
  await loginPage.registrationBranchFilter.fill('Jaipur');
  await loginPage.registrationVillageFilter.fill('Jaipur');
  await loginPage.registrationSearchButton.click();

  await expectEveryRowCellToMatch(loginPage, 3, 'Rajasthan');
  await expectEveryRowCellToMatch(loginPage, 4, 'Jaipur');
  await expectEveryRowCellToMatch(loginPage, 5, 'Jaipur');
  await expectEveryRowCellToMatch(loginPage, 6, 'Jaipur');
});

test('REG-016: Change parent location after selecting children', async ({ page }) => {
  const loginPage = registrationPage(page);

  await loginPage.clearRegistrationFilters();
  await loginPage.registrationStateFilter.fill('Rajasthan');
  await loginPage.registrationDistrictFilter.fill('Jaipur');
  await loginPage.registrationBranchFilter.fill('Jaipur');
  await loginPage.registrationVillageFilter.fill('Jaipur');
  await loginPage.registrationSearchButton.click();
  await expect(loginPage.registrationRows.nth(1).getByRole('cell').nth(3)).toHaveText('Rajasthan');

  await loginPage.registrationStateFilter.fill('Maharashtra');
  await loginPage.registrationSearchButton.click();
  await expect(loginPage.registrationRows).toHaveCount(1);
});

test('REG-017: Filter by Registration Date', async ({ page }) => {
  const loginPage = registrationPage(page);

  await loginPage.clearRegistrationFilters();
  await loginPage.selectRegistrationDate(new Date(2000, 0, 1));
  await expect(loginPage.registrationDateFilter).toHaveValue('1/1/2000');
  await loginPage.registrationSearchButton.click();
  await expect(loginPage.registrationRows).toHaveCount(1);

  await loginPage.clearRegistrationFilters();
  await loginPage.selectRegistrationDate(new Date(2000, 11, 31));
  await expect(loginPage.registrationDateFilter).toHaveValue('12/31/2000');
  await loginPage.registrationSearchButton.click();
  await expect(loginPage.registrationRows).toHaveCount(1);
});

test('REG-018: Filter by Submission Status', async ({ page }) => {
  const loginPage = registrationPage(page);

  for (const status of ['Pending', 'Submitted'] as const) {
    await loginPage.clearRegistrationFilters();
    await loginPage.selectRegistrationSubmissionStatus(status);
    await expect(loginPage.registrationSubmissionStatus).toContainText(status);
  }
});

test('REG-019: Filter by Verification Status', async ({ page }) => {
  const loginPage = registrationPage(page);

  for (const status of ['Verified', 'Pending'] as const) {
    await loginPage.clearRegistrationFilters();
    await loginPage.selectRegistrationVerificationStatus(status);
    await loginPage.registrationSearchButton.click();
    await expectEveryRowCellToContain(loginPage, 8, status);
  }
});

test('REG-020: Filter by Saheli App Access', async ({ page }) => {
  const loginPage = registrationPage(page);

  for (const access of ['Active', 'Inactive'] as const) {
    await loginPage.clearRegistrationFilters();
    await loginPage.selectRegistrationAppAccess(access);
    await loginPage.registrationSearchButton.click();
    await expect(loginPage.registrationAppAccess).toContainText(access);
    await expect(loginPage.registrationRows.nth(1)).toBeVisible();
  }
});

test('REG-021: Filter by Gender', async ({ page }) => {
  const loginPage = registrationPage(page);

  for (const gender of ['All', 'Female', 'Male', 'Other'] as const) {
    await loginPage.clearRegistrationFilters();
    await loginPage.selectRegistrationGender(gender);
    await loginPage.registrationSearchButton.click();
    await expect(loginPage.registrationGender).toContainText(gender);
    await expect(loginPage.registrationRows.nth(1)).toBeVisible();
  }
});

test('REG-022: Filter by Saheli/business type', async ({ page }) => {
  const loginPage = registrationPage(page);

  for (const type of ['Saheli', 'Super Saheli', 'SWB', 'WBC', 'SWB Mapping', 'B2B', 'FPS'] as const) {
    await loginPage.clearRegistrationFilters();
    await loginPage.selectRegistrationSaheliType(type);
    await loginPage.registrationSearchButton.click();
    await expect(loginPage.registrationSaheliType).toContainText(type);
    await expect(loginPage.registrationRows.nth(1)).toBeVisible();
  }
});

test('REG-023: Combine multiple filters', async ({ page }) => {
  const loginPage = registrationPage(page);

  await loginPage.clearRegistrationFilters();
  await loginPage.registrationSearchInput.fill('9000091');
  await loginPage.registrationStateFilter.fill('Rajasthan');
  await loginPage.registrationDistrictFilter.fill('Jaipur');
  await loginPage.registrationBranchFilter.fill('Jaipur');
  await loginPage.registrationVillageFilter.fill('Jaipur');
  await loginPage.selectRegistrationSubmissionStatus('Submitted');
  await loginPage.selectRegistrationVerificationStatus('Verified');
  await loginPage.registrationSearchButton.click();

  await expect(loginPage.registrationRows).toHaveCount(2);
  await expect(loginPage.registrationRows.nth(1).getByRole('cell').nth(0)).toHaveText('9000091');
  await expect(loginPage.registrationRows.nth(1).getByRole('cell').nth(3)).toHaveText('Rajasthan');
  await expect(loginPage.registrationRows.nth(1).getByRole('cell').nth(4)).toHaveText('Jaipur');
  await expect(loginPage.registrationRows.nth(1).getByRole('cell').nth(5)).toHaveText('Jaipur');
  await expect(loginPage.registrationRows.nth(1).getByRole('cell').nth(6)).toHaveText('Jaipur');
  await expect(loginPage.registrationRows.nth(1).getByRole('cell').nth(7)).toContainText('Submitted');
  await expect(loginPage.registrationRows.nth(1).getByRole('cell').nth(8)).toContainText('Verified');
});

test('REG-024: Search with filters that yield no results', async ({ page }) => {
  const loginPage = registrationPage(page);

  await loginPage.clearRegistrationFilters();
  await loginPage.registrationSearchInput.fill('9000091');
  await loginPage.registrationStateFilter.fill('Maharashtra');
  await loginPage.registrationDistrictFilter.fill('Jaipur');
  await loginPage.registrationSearchButton.click();
  await expect(loginPage.registrationRows).toHaveCount(1);
});

test('REG-025: Clear filters and search', async ({ page }) => {
  const loginPage = registrationPage(page);

  await loginPage.clearRegistrationFilters();
  await loginPage.registrationSearchInput.fill('9000091');
  await loginPage.registrationStateFilter.fill('Rajasthan');
  await loginPage.registrationDistrictFilter.fill('Jaipur');
  await loginPage.selectRegistrationVerificationStatus('Verified');
  await loginPage.registrationSearchButton.click();
  await expect(loginPage.registrationRows).toHaveCount(2);

  await loginPage.clearRegistrationFilters();
  await expect(loginPage.registrationSearchInput).toHaveValue('');
  await expect(loginPage.registrationStateFilter).toHaveValue('');
  await expect(loginPage.registrationDistrictFilter).toHaveValue('');
  await expect(loginPage.registrationBranchFilter).toHaveValue('');
  await expect(loginPage.registrationVillageFilter).toHaveValue('');
  await expect(loginPage.registrationDateFilter).toHaveValue('');
  await expect(loginPage.registrationSubmissionStatus).toContainText('Submission Status');
  await expect(loginPage.registrationVerificationStatus).toContainText('Verification Status');
  await expect(loginPage.registrationAppAccess).toContainText('Saheli App Access');
  await expect(loginPage.registrationGender).toContainText('Select Gender');
  await expect(loginPage.registrationSaheliType).toContainText('Saheli');
  await expect(loginPage.registrationRows.nth(1)).toBeVisible();
});

test('REG-005: Select each registration tab', async ({ page }) => {
  await registrationPage(page).visitRegistrationTabs();
});

test('REG-026: Search and Clear buttons support keyboard activation', async ({ page }) => {
  const loginPage = registrationPage(page);

  await loginPage.registrationSearchInput.fill('9000091');
  await loginPage.registrationSearchButton.focus();
  await loginPage.registrationSearchButton.press('Enter');
  await expect(registrationRow(page, '9000091')).toHaveCount(1);

  await loginPage.registrationClearButton.focus();
  await loginPage.registrationClearButton.press('Enter');
  await expect(loginPage.registrationSearchInput).toHaveValue('');
  await expect(loginPage.registrationRows.nth(1)).toBeVisible();
});

test('REG-027: Navigate registration tabs and use browser history when supported', async ({ page }) => {
  const loginPage = registrationPage(page);
  const tabs = loginPage.registrationTabs;
  const tabCount = await tabs.count();
  const visitedUrls: string[] = [];

  expect(tabCount).toBeGreaterThan(0);
  for (let index = 0; index < tabCount; index++) {
    const tab = tabs.nth(index);
    await tab.click();
    await expect(tab).toHaveAttribute('aria-selected', 'true');
    visitedUrls.push(page.url());
  }

  const distinctUrls = new Set(visitedUrls);
  if (distinctUrls.size > 1) {
    const lastUrl = page.url();
    await page.goBack();
    await page.goForward();
    await expect(page).toHaveURL(lastUrl);
  }
});

test('REG-028: Sign Up Form opens its own view', async ({ page }) => {
  const loginPage = registrationPage(page);
  const currentUrl = page.url();

  await expect(loginPage.registrationSignUpForm).toBeVisible();
  await loginPage.registrationSignUpForm.click();
  await expect.poll(async () => (
    page.url() !== currentUrl
    || await page.getByRole('heading', { name: /sign up form/i }).isVisible()
  )).toBe(true);

  await page.getByRole('link', { name: 'Registration', exact: true }).click();
  await expect(loginPage.registrationAllTab).toBeVisible();
});

test('REG-029: Download button is clickable from a filtered list', async ({ page }) => {
  const loginPage = registrationPage(page);
  await searchByFmid(loginPage, '9000091');
  await expect(registrationRow(page, '9000091')).toHaveCount(1);

  await expect(loginPage.registrationDownloadButton).toBeVisible();
  await expect(loginPage.registrationDownloadButton).toBeEnabled();
  await loginPage.registrationDownloadButton.click();
});

test('REG-031: Open and close a random View/Verify popup', async ({ page }) => {
  const loginPage = registrationPage(page);
  const rowCount = await loginPage.registrationRows.count();
  const eligibleRowIndexes: number[] = [];

  for (let index = 1; index < rowCount; index++) {
    const row = loginPage.registrationRows.nth(index);
    const viewVerifyButton = row.getByRole('button', { name: /view\s*\/?\s*verify/i });
    if (
      await viewVerifyButton.count()
      && await viewVerifyButton.isVisible()
      && await viewVerifyButton.isEnabled()
    ) {
      eligibleRowIndexes.push(index);
    }
  }

  expect(eligibleRowIndexes.length, 'Expected a visible row with a View/Verify button').toBeGreaterThan(0);
  const selectedIndex = eligibleRowIndexes[Math.floor(Math.random() * eligibleRowIndexes.length)];
  const row = loginPage.registrationRows.nth(selectedIndex);
  await row.getByRole('button', { name: /view\s*\/?\s*verify/i }).click();

  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  const closeIcon = dialog.locator('.fa-times-circle');
  await expect(closeIcon).toBeVisible();
  await closeIcon.click();
  await expect(dialog).toBeHidden();
  await expect(loginPage.registrationAllTab).toBeVisible();
});

test('REG-032: Open Sign Up Form and visit all registration tabs', async ({ page }) => {
  const loginPage = registrationPage(page);

  await expect(loginPage.registrationSignUpForm).toBeVisible();
  await loginPage.registrationSignUpForm.click();
  await expect(page).toHaveURL(/\/registration\/signupform(?:\/|$)/);

  await page.getByRole('link', { name: 'Registration', exact: true }).click();
  await expect(loginPage.registrationAllTab).toBeVisible();

  const tabs = loginPage.registrationTabs;
  const tabCount = await tabs.count();
  expect(tabCount).toBeGreaterThan(0);

  for (let index = 0; index < tabCount; index++) {
    const tab = tabs.nth(index);
    await tab.click();
    await expect(tab).toHaveAttribute('aria-selected', 'true');
  }

  await loginPage.openRegistrationAllTab();
});

test('REG-036: Pagination keeps active filters on every page', async ({ page }) => {
  const loginPage = registrationPage(page);
  await loginPage.registrationStateFilter.fill(process.env.TEST_PAGINATION_STATE ?? 'Rajasthan');
  await loginPage.registrationSearchButton.click();

  await expect(loginPage.registrationPagination).toBeVisible();
  const next = loginPage.registrationNextPageButton;
  test.skip(!(await next.count()), 'The configured state does not return multiple pages');
  await expect(next).toBeVisible();

  const firstPage = await getVisibleFmids(loginPage);
  await next.click();
  await expect.poll(() => getVisibleFmids(loginPage)).not.toEqual(firstPage);
  await expect(loginPage.registrationStateFilter).toHaveValue(process.env.TEST_PAGINATION_STATE ?? 'Rajasthan');
  await expectEveryRowCellToMatch(loginPage, 3, process.env.TEST_PAGINATION_STATE ?? 'Rajasthan');
});

test('REG-043: Pagination navigates first, second, and last pages', async ({ page }) => {
  const loginPage = registrationPage(page);
  const pagination = loginPage.registrationPagination;
  await expect(pagination).toBeVisible();

  const currentPage = pagination.locator('li.current');
  if (!(await currentPage.innerText()).includes('page 1')) {
    await clickPaginationPage(pagination, '1');
  }
  await expect(currentPage).toContainText('page 1');
  const firstPageFmids = await getVisibleFmids(loginPage);
  expect(firstPageFmids.length).toBeGreaterThan(0);

  const numberedPageLinks = pagination.locator(
    'li:not(.pagination-previous):not(.pagination-next):not(.current) a',
  );
  test.skip(!(await numberedPageLinks.count()), 'The registration list has no second page');

  const secondPageNumber = (await numberedPageLinks.first().locator('span').last().innerText()).trim();
  expect(secondPageNumber).toBe('2');
  await clickPaginationPage(pagination, secondPageNumber);
  console.log('After page 2 click:', await pagination.count(), await pagination.innerText().catch(() => 'missing'));
  console.log('Current pagination markup:', await pagination.evaluate(element => element.outerHTML).catch(() => 'missing'));
  await expect(currentPage).toContainText('2');

  const secondPageFmids = await getVisibleFmids(loginPage);
  expect(secondPageFmids.length).toBeGreaterThan(0);
  expect(secondPageFmids).not.toEqual(firstPageFmids);

  const lastPageLink = pagination.locator(
    'li:not(.pagination-previous):not(.pagination-next):not(.current) a',
  ).last();
  const lastPageNumber = (await lastPageLink.locator('span').last().innerText()).trim();
  expect(Number(lastPageNumber)).toBeGreaterThan(2);
  await clickPaginationPage(pagination, lastPageNumber);
  await expect(currentPage).toContainText(lastPageNumber);

  const lastPageFmids = await getVisibleFmids(loginPage);
  expect(lastPageFmids.length).toBeGreaterThan(0);
  expect(lastPageFmids).not.toEqual(secondPageFmids);
});


