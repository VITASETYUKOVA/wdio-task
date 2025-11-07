import assert from 'assert';
import loginPage from '../pageobjects/login.page.js';
import inventoryPage from '../pageobjects/inventory.page.js';
import cartPage from '../pageobjects/cart.page.js';
import checkoutPage from '../pageobjects/checkout.page.js';

describe('Checkout empty cart', () => {
  it('should not allow checkout with an empty cart', async () => {
    
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');

    await inventoryPage.openCart();

    const cartCount = await cartPage.getCartItemsCount();
    assert.strictEqual(cartCount, 0, 'Сart must be empty');

    await cartPage.openCheckout();

    const url = await browser.getUrl();
    assert.ok(url.includes('checkout-step-one.html'), 'Should be on checkout-step-one.html');

    await checkoutPage.continueCheckout();

    const errorMsg = await checkoutPage.errorMessage.getText();
    assert.ok(errorMsg.toLowerCase().includes('error'), `An error should appear, received: ${errorMsg}`);
  });
});