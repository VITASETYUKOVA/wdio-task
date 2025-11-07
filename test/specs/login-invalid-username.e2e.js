import { faker } from '@faker-js/faker';
import loginPage from '../pageobjects/login.page.js';

describe('Login with invalid username (POM)', () => {
    it('should show error for invalid username', async () => {
        await loginPage.open();


        const invalidUsername = faker.internet.username();

        await loginPage.usernameInput.setValue(invalidUsername);
        await loginPage.passwordInput.setValue('secret_sauce');
        await loginPage.loginButton.click();
        await loginPage.errorMessage.waitForDisplayed({ timeout: 5000 });

        const text = await loginPage.errorMessage.getText();
        expect(text).toContain('Username and password do not match any user');
    });
});