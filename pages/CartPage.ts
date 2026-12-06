import { Page, Locator } from '@playwright/test';

export class CartPage {

    readonly page: Page;
    readonly cartTitle: Locator;
    readonly cartItems: Locator;
    readonly checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartTitle = page.locator('.title');
        this.cartItems = page.locator('.cart_item');
        this.checkoutButton = page.locator('#checkout');
    }
    async proceedToCheckout() {
    await this.checkoutButton.click();
}

}