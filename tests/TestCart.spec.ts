import { test, expect } from '@playwright/test';
import { TestPage } from '../Page/TestPage';

test('Verify 2nd highest laptop price in cart', async ({ page }) => {

    const tp = new TestPage(page);

    const result = await tp.laptop();

    const {

        items,
        total,
        average,
        min,
        max,
        top2,
        cartVerified
    } = result;

    // Validate products available
    expect(items.length).toBeGreaterThan(0);

    // Validate top2 products
    expect(top2.length).toBe(2);

    // Validate cart item
    expect(cartVerified).toBeTruthy();

    // Validate average
    expect(average).toBeCloseTo(
        total / items.length,
        2
    );

    // Validate minimum price
    expect(min).toBe(
        Math.min(...items.map(i => i.price))
    );

    // Validate maximum price
    expect(max).toBe(
        Math.max(...items.map(i => i.price))
    );
});