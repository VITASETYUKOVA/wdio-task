import loginPage from '../pageobjects/login.page.js';
import inventoryPage from '../pageobjects/inventory.page.js';
import cartPage from '../pageobjects/cart.page.js';

describe('Cart saved after logout', () => {
  it('should keep cart items after relogin', async () => {
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addProductToCart();
    await cartPage.logout();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.openCart();
    await expect(cartPage.cartItems).toBeElementsArrayOfSize({ eq: 1 });
  });
});