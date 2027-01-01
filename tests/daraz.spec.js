import { verifyProductCount, verifyFreeShipping } from '../utils/helpers.js';
import { test, expect } from '@playwright/test';

import { HomePage } from '../pages/HomePage.js';
import { SearchResultsPage } from '../pages/SearchResultsPage.js';
import { ProductPage } from '../pages/ProductPage.js';

// TEST 1: Search, Filter and Open Product
test('Search, Filter and Open Product on Daraz', async ({ page }) => {

  const homePage = new HomePage(page);
  const searchPage = new SearchResultsPage(page);
  const productPage = new ProductPage(page);

  await homePage.open();

  await homePage.searchProduct('electronics');

  await expect(page).toHaveURL(/electronics/i);

  await expect(searchPage.productCards.first()).toBeVisible();

  await searchPage.applyBrandFilter();

  await expect(searchPage.brandFilter).toBeChecked();

  await searchPage.applyPriceFilter(500, 5000);

  await expect(searchPage.productCards.first()).toBeVisible();

 const productCount = await verifyProductCount(searchPage.productCards);

expect(productCount).toBeGreaterThan(0);

  console.log('Filtered products:', productCount);

  await searchPage.openProduct('Cyclone Honda Straight 3');

  await productPage.verifyProductPage();
});


// TEST 2: Verify Free Shipping
test('Verify Free Shipping on Daraz Product', async ({ page }) => {

  const productPage = new ProductPage(page);

  await productPage.openFreeShippingProduct();

  await verifyFreeShipping(productPage.freeShipping);
});
