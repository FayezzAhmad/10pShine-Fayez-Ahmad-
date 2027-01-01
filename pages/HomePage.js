
export class HomePage {
  constructor(page) {
    this.page = page;

    this.searchBar = page.getByRole('searchbox', {
      name: 'Search in Daraz'
    });
  }

  async open() {
    await this.page.goto('https://www.daraz.pk/');
  }

  async searchProduct(product) {
    await this.searchBar.fill(product);
    await this.searchBar.press('Enter');
  }
}
