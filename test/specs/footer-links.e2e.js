import loginPage from '../pageobjects/login.page.js';
import footerPage from '../pageobjects/footer.page.js';

describe('Footer links', () => {
  it('should open footer links', async () => {
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    await footerPage.clickTwitter();
    await footerPage.clickFacebook();
    await footerPage.clickLinkedin();
  });
});