
import { getProductCards } from '../utils/helpers.js';

export class SearchResultsPage {
  constructor(page) {
    this.page = page;

    this.productCards = getProductCards(page);

    this.brandFilter = page.getByRole('checkbox', {
      name: 'AutoJin'
    });

    this.minPrice = page.getByRole('spinbutton', {
      name: 'Min'
    });

    this.maxPrice = page.getByRole('spinbutton', {
      name: 'Max'
    });
  }

  async applyBrandFilter() {
    await this.brandFilter.check();
  }

  async applyPriceFilter(min, max) {
    await this.minPrice.fill(String(min));
    await this.maxPrice.fill(String(max));

    await this.page.getByRole('button').nth(2).click();
  }

  async getProductCount() {
    return await this.productCards.count();
  }

  async openProduct(productName) {
    await this.page.getByRole('link', {
      name: productName
    }).first().click();
  }
}
