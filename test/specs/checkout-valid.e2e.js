import loginPage from '../pageobjects/login.page.js';
import inventoryPage from '../pageobjects/inventory.page.js';
import checkoutPage from '../pageobjects/checkout.page.js';

describe('Checkout valid cart ', () => {

  it('should complete checkout successfully with dynamic user data', async () => {

    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addProductToCart();
    await inventoryPage.openCart();
    await checkoutPage.startCheckout();
    await checkoutPage.fillForm();
    await checkoutPage.continueCheckout();
    await checkoutPage.finishCheckout();

    const text = await checkoutPage.successMessage.getText();
    expect(text.toLowerCase()).toContain('thank you for your order');

    await checkoutPage.backHome();
    await expect(inventoryPage.products).toBeElementsArrayOfSize({ gte: 1 });

  });

});