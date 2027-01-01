
import { expect } from '@playwright/test';

export function getProductCards(page) {
  return page.locator(
    'a[href*="/products/"]:has(img[type="product"])'
  );
}

export async function verifyProductCount(productCards) {
  const count = await productCards.count();

  if (count === 0) {
    throw new Error('No products were found!');
  }

  return count;
}

export async function verifyFreeShipping(shippingLocator) {
  await expect(shippingLocator).toBeVisible({
    timeout: 15000
  });

  return true;
}
