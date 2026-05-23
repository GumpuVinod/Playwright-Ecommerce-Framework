import { Page } from '@playwright/test';

type Product = {
    title: string | null;
    price: number;
};

export class TestPage {

    constructor(private page: Page) { }

    async laptop() {

        // Launch website
        await this.page.goto('https://www.demoblaze.com/');

        // Click on Laptops category
        await this.page.locator("//a[text()='Laptops']").click();

        // Wait for products to load
        await this.page.locator('.hrefch').first().waitFor();

        // Capture all products
        const productElements = await this.page.locator('.hrefch').all();

        const items: Product[] = [];

        // Fetch product names and prices
        for (let i = 0; i < productElements.length; i++) {

            const title = await productElements[i].textContent();

            const priceText = await this.page
                .locator('.card-block h5')
                .nth(i)
                .textContent();

            const price = Number(
                priceText?.replace('$', '').trim()
            );

            items.push({
                title,
                price
            });
        }

        console.log('All Products:', items);

        // Sort products in descending order
        items.sort((a, b) => b.price - a.price);

        // Calculations
        const total = items.reduce(
            (sum, item) => sum + item.price,
            0
        );

        const average = total / items.length;

        const min = Math.min(...items.map(i => i.price));

        const max = Math.max(...items.map(i => i.price));

        // Top 2 expensive products
        const top2 = items.slice(0, 2);

        console.log('Top 2 Products:', top2);

        // Get 2nd highest product
        const secondHighest = top2[1];

        // Open product
        await this.page
            .locator(`//a[text()='${secondHighest.title?.trim()}']`)
            .click();

        // Handle alert BEFORE click
        this.page.once('dialog', async dialog => {

            console.log(dialog.message());

            await dialog.accept();
        });

        // Add to cart
        await this.page
            .locator("//a[text()='Add to cart']")
            .click();

        console.log('Product added');

        // Go to cart
        await this.page.locator('#cartur').click();

        // Wait for cart item
        await this.page.locator("//tr/td[2]").first().waitFor();

        // Capture cart product
        const cartProduct = await this.page
            .locator("//tr/td[2]")
            .first()
            .textContent();

        // Verification
        const cartVerified =
            cartProduct?.trim() === secondHighest.title?.trim();

        console.log('Cart Verified:', cartVerified);

        return {
            items,
            total,
            average,
            min,
            max,
            top2,
            cartVerified
        };
    }
}