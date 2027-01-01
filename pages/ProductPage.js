
export class ProductPage {
  constructor(page) {
    this.page = page;

   this.freeShipping = page.locator('div').filter({
  hasText: /^Standard DeliveryGuaranteed by .*FREE$/
}).nth(1);
  }

  async verifyProductPage() {
    await this.page.waitForURL(/-i\d+-s\d+\.html/);
  }

  async openFreeShippingProduct() {
  await this.page.goto(
    'https://www.daraz.pk/products/5-100-i1969774828-s14056132379.html',
    {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    }
  );
  }
}