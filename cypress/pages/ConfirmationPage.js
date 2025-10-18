// cypress/pages/ConfirmationPage.js
class ConfirmationPage {
  elements = {
    header: () => cy.get('h2.complete-header, .complete-header'),
    backHome: () => cy.get('[data-test="back-to-products"]'),
  }

  assertThankYou() {
    cy.url().should('include', '/checkout-complete.html');
    this.elements.header().contains('THANK YOU FOR YOUR ORDER', { matchCase: false }).should('be.visible');
  }

  backToProducts() {
    this.elements.backHome().click();
    cy.url().should('include', '/inventory.html');
  }
}

export default new ConfirmationPage();
