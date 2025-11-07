class FooterPage {
  get twitterLink() { return $('a[href*="twitter"]'); }
  get facebookLink() { return $('a[href*="facebook"]'); }
  get linkedinLink() { return $('a[href*="linkedin"]'); }

  async clickTwitter() {
    await this.twitterLink.click();
  }

  async clickFacebook() {
    await this.facebookLink.click();
  }

  async clickLinkedin() {
    await this.linkedinLink.click();
  }
}

export default new FooterPage();