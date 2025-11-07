import loginPage from '../pageobjects/login.page.js';
import cartPage from '../pageobjects/cart.page.js';

describe('Logout test', () => {
  it('should logout successfully', async () => {
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    await cartPage.logout();
    await expect(browser).toHaveUrl('https://www.saucedemo.com/');
  });
});