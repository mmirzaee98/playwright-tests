import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly burgerMenu: Locator;
  readonly logoutLink: Locator;
  readonly sortDropdown: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.burgerMenu = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
  }

  async addItemToCart(itemName: string) {
    const item = this.page.locator(`.inventory_item:has-text("${itemName}") button`);
    await item.click();
  }

  async removeItemFromCart(itemName: string) {
    const item = this.page.locator(`.inventory_item:has-text("${itemName}") button:has-text("Remove")`);
    await item.click();
  }

  async expectCartCount(count: number) {
    await expect(this.cartBadge).toHaveText(count.toString());
  }

  async expectTitle(text: string) {
    await expect(this.title).toHaveText(text);
  }

  async sortBy(option: string) {
    await this.sortDropdown.selectOption(option);
  }

  async logout() {
    await this.burgerMenu.click();
    await this.logoutLink.click();
  }
}