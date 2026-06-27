import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('SauceDemo Login Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('should login with valid credentials', async () => {
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.expectLoginSuccess();
  });

  test('should show error for invalid credentials', async () => {
    await loginPage.login('wrong_user', 'wrong_password');
    await loginPage.expectError('Username and password do not match');
  });

  test('should show error for locked out user', async () => {
    await loginPage.login('locked_out_user', 'secret_sauce');
    await loginPage.expectError('locked out');
  });

  test('should show error for empty username', async () => {
    await loginPage.login('', 'secret_sauce');
    await loginPage.expectError('Username is required');
  });
});