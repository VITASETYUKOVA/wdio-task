import { faker } from '@faker-js/faker';

class CheckoutPage {
  get firstNameInput() { return $('#first-name'); }
  get lastNameInput() { return $('#last-name'); }
  get postalCodeInput() { return $('#postal-code'); }
  get continueButton() { return $('#continue'); }
  get finishButton() { return $('#finish'); }
  get backHomeButton() { return $('#back-to-products'); }
  get successMessage() { return $('.complete-header'); }
  get checkoutButton() { return $('#checkout'); }
  get errorMessage() { return $('.error-message-container'); } 

  async startCheckout() {
    await this.checkoutButton.click();
  }

  async fillForm() {
    await this.firstNameInput.setValue(faker.person.firstName());
    await this.lastNameInput.setValue(faker.person.lastName());
    await this.postalCodeInput.setValue(faker.location.zipCode());
  }

  async continueCheckout() {
    await this.continueButton.click();
  }

  async finishCheckout() {
    await this.finishButton.click();
  }

  async backHome() {
    await this.backHomeButton.click();
  }
}

export default new CheckoutPage();