import { expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/loginpages';

export async function login(page: Page) {
  const phoneNumber = process.env.TEST_PHONE;
  const password = process.env.TEST_PASSWORD;

  expect(phoneNumber, 'TEST_PHONE environment variable is required').toBeTruthy();
  expect(password, 'TEST_PASSWORD environment variable is required').toBeTruthy();

  const loginPage = new LoginPage(page);
  await loginPage.goto(process.env.BASE_URL ?? 'https://qa.frontiermarkets.in');
  await loginPage.login(phoneNumber!, password!);

  await expect(loginPage.registrationAllTab).toBeVisible({ timeout: 60_000 });
  await expect(page).toHaveURL(/\/registration(?:\/|$)/, { timeout: 60_000 });
}
