// cypress/pages/CheckoutPage.js
class CheckoutPage {
  elements = {
    firstName: () => cy.get('[data-test="firstName"]'),
    lastName: () => cy.get('[data-test="lastName"]'),
    postalCode: () => cy.get('[data-test="postalCode"]'),
    continueBtn: () => cy.get('[data-test="continue"]'),
    finishBtn: () => cy.get('[data-test="finish"]'),
  }

  fillStepOne({ firstName, lastName, postalCode }) {
    cy.url().should('include', '/checkout-step-one.html');
    this.elements.firstName().type(firstName);
    this.elements.lastName().type(lastName);
    this.elements.postalCode().type(postalCode);
    this.elements.continueBtn().click();
  }

  finishOrder() {
    cy.url().should('include', '/checkout-step-two.html');
    cy.get('.cart_item').should('have.length', 2);
    this.elements.finishBtn().click();
  }
}

export default new CheckoutPage();
