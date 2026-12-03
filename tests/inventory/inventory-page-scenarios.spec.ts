import { test, expect } from '../../src/fixtures/test-fixtures';
import { products } from '../../src/data/products';
import { users } from '../../src/data/users';
import type { Product } from '../../src/models/product.model';

test.describe('Inventory page', () => {
  test.beforeEach(async ({ auth }) => {
    await auth.openLogin();
    await auth.loginAs(users.standard);
  });

  test('displays all products with prices and add-to-cart controls', async ({
    inventoryPage,
  }) => {
    await expect(inventoryPage.productsHeading).toBeVisible();
    await expect(inventoryPage.productCards).toHaveCount(products.length);
    await expect(inventoryPage.productNames).toHaveText(
      products.map((product) => product.name),
    );

    for (const product of products) {
      const card = inventoryPage.productItem(product.name);
      await expect(card).toContainText(formatPrice(product));
      await expect(card.getByRole('img', { name: product.name })).toBeVisible();
      await expect(
        card.getByRole('button', { name: 'Add to cart' }),
      ).toBeVisible();
    }
  });

  test('sorts products by name and price in both directions', async ({
    inventoryPage,
  }) => {
    const sortCases = [
      {
        option: 'za' as const,
        sorted: [...products].sort((a, b) => b.name.localeCompare(a.name)),
      },
      {
        option: 'lohi' as const,
        sorted: [...products].sort((a, b) => a.price - b.price),
      },
      {
        option: 'hilo' as const,
        sorted: [...products].sort((a, b) => b.price - a.price),
      },
      {
        option: 'az' as const,
        sorted: [...products].sort((a, b) => a.name.localeCompare(b.name)),
      },
    ];

    for (const { option, sorted } of sortCases) {
      await inventoryPage.sortBy(option);
      await expect(inventoryPage.productNames).toHaveText(
        sorted.map((product) => product.name),
      );
      await expect(inventoryPage.productPrices).toHaveText(
        sorted.map(formatPrice),
      );
    }
  });

  test('adds a product to the cart and removes it again', async ({
    inventoryPage,
  }) => {
    const product = products[0];
    const button = inventoryPage.productButton(product.name);

    await inventoryPage.addProductByName(product.name);

    await expect(inventoryPage.cartBadge).toHaveText('1');
    await expect(button).toHaveText('Remove');

    await inventoryPage.removeProductByName(product.name);

    await expect(inventoryPage.cartBadge).toBeHidden();
    await expect(button).toHaveText('Add to cart');
  });
});

function formatPrice(product: Product): string {
  return `$${product.price.toFixed(2)}`;
}
