import { Page, Locator } from '@playwright/test';

export class ProductsPage {

    readonly page: Page;
    readonly productTitle: Locator;
    readonly cartLink: Locator;
    readonly cartBadge: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productTitle = page.locator('.title');
        this.cartLink = page.locator('.shopping_cart_link');
        this.cartBadge = page.locator('.shopping_cart_badge');
    }

    async addProductToCart(productName: string) {
        const product = this.page.locator('.inventory_item')
            .filter({ hasText: productName });

        await product.getByRole('button', { name: 'Add to cart' }).click();
    }
    async removeProductFromCart(productName: string) {
    const product = this.page.locator('.inventory_item')
        .filter({ hasText: productName });

    await product.getByRole('button', { name: 'Remove' }).click();
}
    async openCart() {
        await this.cartLink.click();
    }
}