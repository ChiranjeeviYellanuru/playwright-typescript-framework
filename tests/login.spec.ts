
import { expect } from '@playwright/test';
import { test } from '../fixtures/fixtures';
import { validUser, lockedUser, invalidUser } from '../test-data/users';

// Global hooks
test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
});

test.afterEach(async ({}, testInfo) => {
    console.log(`Test: ${testInfo.title}`);
    console.log(`Status: ${testInfo.status}`);
});

// Test data
const loginUsers = [
    validUser,
    lockedUser,
    invalidUser
];

// Login Tests
test.describe('Login Tests @regression', () => {

    loginUsers.forEach((user, index) => {

        test(`Login test ${index + 1} - ${user.username} @smoke`, async ({ page, loginPage }) => {

            await loginPage.login(
                user.username,
                user.password
            );

            if (user.expectedResult === 'success') {
                await expect(page).toHaveURL(/inventory/);
            } else {
                await expect(page.locator('[data-test="error"]'))
                    .toHaveText(user.expectedMessage);
            }
        });
    });
});

// Cart Tests
test.describe('Cart Tests', () => {

    test('Add product to cart', async ({
        page,
        loginPage,
        productsPage,
        cartPage
    }) => {

        await loginPage.login('standard_user', 'secret_sauce');

        await expect(productsPage.productTitle).toHaveText('Products');

        await productsPage.addProductToCart('Sauce Labs Backpack');
        await expect(productsPage.cartBadge).toHaveText('1');

        await productsPage.addProductToCart('Sauce Labs Bike Light');
        await expect(productsPage.cartBadge).toHaveText('2');

        await productsPage.removeProductFromCart('Sauce Labs Backpack');
        await expect(productsPage.cartBadge).toHaveText('1');

        await productsPage.openCart();

        await expect(page).toHaveURL(/cart.html/);
        await expect(cartPage.cartTitle).toHaveText('Your Cart');
        await expect(cartPage.cartItems).toHaveCount(1);

        await cartPage.proceedToCheckout();

        await expect(page).toHaveURL(/checkout-step-one/);
    });
});
