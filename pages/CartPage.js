export class CartPage {
  constructor(page) {
    this.page = page;
  }

  async addProduct(name) {
    await this.page
      .getByRole('link')
      .filter({ has: this.page.getByRole('heading', { name, exact: true }) })
      .click();
    await this.page.getByRole('heading', { level: 1, name, exact: true }).waitFor();
    await this.page.getByRole('button', { name: 'Add to cart' }).click();
  }

  async open() {
    await this.page.getByRole('link', { name: 'Cart', exact: true }).click();
  }

  async removeProduct(name) {
    const row = this.page
      .getByRole('listitem')
      .filter({ has: this.page.getByRole('button', { name: 'Delete' }) })
      .filter({ hasText: name });
    await row.getByRole('button', { name: 'Delete' }).click();
  }

  async clear() {
    await this.page.getByRole('button', { name: 'Clear cart' }).click();
  }
}
