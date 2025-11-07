class InventoryPage {
  get products() { return $$('.inventory_item'); }
  get firstAddToCartBtn() { return $('button.btn_inventory'); }
  get cartIcon() { return $('.shopping_cart_link'); }
  get sortDropdown() { return $('.product_sort_container'); }

  async addProductToCart() {
    await this.firstAddToCartBtn.click();
  }

  async openCart() {
    await this.cartIcon.click();
  }

  async sort(optionText) {
    await this.sortDropdown.selectByVisibleText(optionText);
  }
}

export default new InventoryPage();