// cypress/pages/CartPage.js
class CartPage {
  elements = {
    items: () => cy.get('.cart_item'),
    checkoutBtn: () => cy.get('[data-test="checkout"]'),
  }

  assertLoaded() {
    cy.url().should('include', '/cart.html');
    this.elements.items().should('have.length.at.least', 2);
  }

  proceedToCheckout() {
    this.elements.checkoutBtn().click();
  }
}

export default new CartPage();
