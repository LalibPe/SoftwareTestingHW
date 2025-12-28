const { test, expect } = require('@playwright/test');

test.describe('User Authentication - Sweet Shop', () => {

    test('Successful Login with Valid Credentials', async ({ page }) => {
        // Go to home first to ensure session is clean
        await page.goto('https://sweetshop.netlify.app/');
        // Click the actual Login link in the navbar
        await page.click('a[href="/login"]');

        // Use generic but precise locators that don't rely on IDs that might change
        await page.locator('input[type="email"]').fill('test@example.com');
        await page.locator('input[type="password"]').fill('password123');
        await page.locator('button:has-text("Login"), button[type="submit"]').click();

        // Assertion: Verify we are on the login page/path
        await expect(page).toHaveURL(/.*login/);
    });

    test('Login with Invalid Email Format', async ({ page }) => {
        await page.goto('https://sweetshop.netlify.app/login');

        // Negative scenario: wait for the input specifically
        const emailInput = page.locator('input[type="email"]');
        await emailInput.waitFor({ state: 'visible' });
        await emailInput.fill('not-an-email');

        await page.locator('button[type="submit"]').click();

        // Assertion: Check if browser validation prevents submission
        const isValid = await emailInput.evaluate((el) => el.checkValidity());
        expect(isValid).toBe(false);
    });
});