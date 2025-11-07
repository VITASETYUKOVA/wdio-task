class CartPage {
  get checkoutButton() { return $('#checkout'); }
  get cartItems() { return $$('.cart_item'); }
  get burgerButton() { return $('#react-burger-menu-btn'); }
  get logoutLink() { return $('#logout_sidebar_link'); }

  async openCheckout() {
    await this.checkoutButton.click();
  }

  async getCartItemsCount() {
    const items = await this.cartItems;
    return items.length;
  }

  async logout() {
    await this.burgerButton.click();
    await this.logoutLink.click();
  }
}

export default new CartPage();