import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Inventory Page Tests', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.expectLoginSuccess();
  });

  test('should display Products title', async () => {
    await inventoryPage.expectTitle('Products');
  });

  test('should add item to cart', async () => {
    await inventoryPage.addItemToCart('Sauce Labs Backpack');
    await inventoryPage.expectCartCount(1);
  });

  test('should add multiple items to cart', async () => {
    await inventoryPage.addItemToCart('Sauce Labs Backpack');
    await inventoryPage.addItemToCart('Sauce Labs Bike Light');
    await inventoryPage.expectCartCount(2);
  });

  test('should remove item from cart', async () => {
    await inventoryPage.addItemToCart('Sauce Labs Backpack');
    await inventoryPage.expectCartCount(1);
    await inventoryPage.removeItemFromCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).not.toBeVisible();
  });

  test('should logout successfully', async () => {
    await inventoryPage.logout();
    await expect(loginPage.usernameInput).toBeVisible();
  });
});

const testUsers = [
  { username: 'standard_user', password: 'secret_sauce', shouldPass: true },
  { username: 'locked_out_user', password: 'secret_sauce', shouldPass: false },
  { username: 'problem_user', password: 'secret_sauce', shouldPass: true },
  { username: 'invalid_user', password: 'wrong_pass', shouldPass: false },
];

test.describe('Data-Driven Login Tests', () => {
  for (const user of testUsers) {
    test(`login with ${user.username} should ${user.shouldPass ? 'succeed' : 'fail'}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.goto();
      await loginPage.login(user.username, user.password);
      if (user.shouldPass) {
        await loginPage.expectLoginSuccess();
      } else {
        await expect(loginPage.errorMessage).toBeVisible();
      }
    });
  }
});