const { test, expect } = require('@playwright/test');

test.describe('Shopping & Checkout - Sweet Shop', () => {

    test('Verify Adding a Single Item to Basket', async ({ page }) => {
        await page.goto('https://sweetshop.netlify.app/sweets');
        await page.click('a[data-id="1"]');
        const badge = page.locator('.badge-success');
        await expect(badge).toHaveText('1');
    });

    test('Checkout Form with Empty Fields', async ({ page }) => {
        await page.goto('https://sweetshop.netlify.app/basket');
        await page.click('button.btn-primary');
        const form = page.locator('form.needs-validation');
        await expect(form).toHaveClass(/was-validated/);
    });

    test('Basket Quantity Boundary - Verify change', async ({ page }) => {
        await page.goto('https://sweetshop.netlify.app/sweets');
        await page.click('a[data-id="1"]');
        await page.goto('https://sweetshop.netlify.app/basket');
        const qtyInput = page.locator('input[type="number"]');
        await qtyInput.clear();
        await qtyInput.fill('10');
        await expect(qtyInput).toHaveValue('10');
    });
});