import loginPage from '../pageobjects/login.page.js';
import inventoryPage from '../pageobjects/inventory.page.js';

describe('Sorting test', () => {
  it('should sort by all options', async () => {
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    const options = [
      'Name (A to Z)',
      'Name (Z to A)',
      'Price (low to high)',
      'Price (high to low)'
    ];
    for (const opt of options) {
      await inventoryPage.sort(opt);
    }
  });
});