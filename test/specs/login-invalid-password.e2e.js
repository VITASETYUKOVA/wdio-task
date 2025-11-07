import { faker } from '@faker-js/faker';
import loginPage from '../pageobjects/login.page.js';

describe('Login with invalid password (POM)', () => {
  it('should show error for invalid password', async () => {
    await loginPage.open();
    const invalidPassword = faker.internet.password();
    await loginPage.login('standard_user', invalidPassword);

    const errorText = await loginPage.getErrorText();
    expect(errorText).toContain('Username and password do not match any user');
  });
});